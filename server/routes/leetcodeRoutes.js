import express from 'express';

const router = express.Router();

const LEETCODE_USERNAME = process.env.LEETCODE_USERNAME || 'mr_baraiya';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

const FALLBACK_STATS = {
  username: LEETCODE_USERNAME,
  totalSolved: 503,
  easySolved: 210,
  mediumSolved: 245,
  hardSolved: 48,
  rating: 1582,
  ranking: 'Top 15%',
  acceptanceRate: '68.4%',
  source: 'fallback',
};

let cachedStats = null;
let cachedAt = 0;

const LEETCODE_QUERY = `
  query userProfile($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      submitStats {
        totalSubmissionNum {
          difficulty
          submissions
        }
      }
    }
    userContestRanking(username: $username) {
      rating
      topPercentage
    }
  }
`;

/**
 * Fetch and cache public LeetCode stats for the configured profile.
 */
router.get('/', async (req, res) => {
  const now = Date.now();
  if (cachedStats && now - cachedAt < CACHE_TTL_MS) {
    return res.json(cachedStats);
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`LeetCode GraphQL returned ${response.status}`);
    }

    const payload = await response.json();
    const acList = payload?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    const totalList = payload?.data?.matchedUser?.submitStats?.totalSubmissionNum;
    const contest = payload?.data?.userContestRanking;

    if (!Array.isArray(acList) || acList.length === 0) {
      throw new Error('LeetCode profile payload missing submission stats');
    }

    const getCount = (diff) => acList.find((item) => item.difficulty === diff)?.count ?? 0;
    const acAll = acList.find((item) => item.difficulty === 'All');
    const totalAll = totalList?.find((item) => item.difficulty === 'All');

    const acceptanceRate =
      acAll?.submissions && totalAll?.submissions
        ? `${((acAll.submissions / totalAll.submissions) * 100).toFixed(1)}%`
        : FALLBACK_STATS.acceptanceRate;

    const liveStats = {
      username: LEETCODE_USERNAME,
      totalSolved: getCount('All') || FALLBACK_STATS.totalSolved,
      easySolved: getCount('Easy') || FALLBACK_STATS.easySolved,
      mediumSolved: getCount('Medium') || FALLBACK_STATS.mediumSolved,
      hardSolved: getCount('Hard') || FALLBACK_STATS.hardSolved,
      rating: contest?.rating ? Math.round(contest.rating) : FALLBACK_STATS.rating,
      ranking: contest?.topPercentage ? `Top ${contest.topPercentage.toFixed(1)}%` : FALLBACK_STATS.ranking,
      acceptanceRate,
      source: 'live',
    };

    cachedStats = liveStats;
    cachedAt = now;
    return res.json(liveStats);
  } catch (err) {
    console.warn('[LeetCode API Warning]', err.message);
    return res.json(cachedStats || FALLBACK_STATS);
  }
});

export default router;
