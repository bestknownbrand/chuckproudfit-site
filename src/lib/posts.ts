export type Post = {
  slug: string;
  title: string;
  date: string;
  sourceUrl: string;
  excerpt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "every-person-a-platform",
    title: "Every Person a Platform",
    date: "2019-08-14",
    sourceUrl: "https://atworkonpurpose.org/every-person-a-platform/",
    excerpt:
      "More important than any organizational platform is the individual platform we establish through everyday faithfulness at work.",
    body: [
      "For many of us in leadership, the organizations we steward become platforms for influence. But more important than any organizational platform is the individual platform we establish through everyday faithfulness at work. I was reminded of this recently when my friend and colleague Lisa Slayton left her role as CEO of the Pittsburgh Leadership Foundation to launch a consultancy called Tamim Partners. Lisa’s impressive legacy includes innovative programming that guides Christians to integrate faith and work; extensive partnerships for community and city flourishing; sustained support of leadership foundations in other cities; and insightful service on the boards of several national organizations.",
      "Beyond all this, though, is the Lisa I have come to treasure: a mentor to many younger leaders, an important national voice for the faith at work movement, a faithful wife, a selfless mother, a thoughtful friend, and much more. Lisa reminds me that we build our working witness one day at a time, and that who we are becoming in Christ every day is even more important than how we are serving on any given day.",
      "Please join me in celebrating this new chapter in Lisa’s journey at work.",
    ],
  },
  {
    slug: "relational-before-transactional",
    title: "Relational before transactional",
    date: "2019-09-25",
    sourceUrl: "https://atworkonpurpose.org/relational-before-transactional/",
    excerpt:
      "We work together at the speed of trust, and trust is established through relationship.",
    body: [
      "Over the past few months, I’ve watched a series of ministry initiatives struggle because they prioritized the transactional too much over the relational. We work together at the speed of trust, but trust is established through relationship. However well intended, when we rush into projects with colleagues, striving to make something happen before we have a solid relational foundation, we are inviting trouble.",
      "I encourage everyone to focus time on building relationships early in a project, and then ramp up production as the relationships form and flourish. If you find yourself thrust into a project that needs immediate output, weave as much relationship building as possible into the effort.",
    ],
  },
  {
    slug: "dream-with-me",
    title: "Dream with Me!",
    date: "2019-12-26",
    sourceUrl: "https://atworkonpurpose.org/dream-with-me/",
    excerpt:
      "A citywide network of churches building enterprises that integrate business and ministry.",
    body: [
      "Here in Cincinnati, we’ve just launched a learning community of almost a dozen local churches building faith-based enterprises into their mix of ministry. For many of them, it’s a creative way to re-purpose local church facilities, with a number of blessings: workplace ministry delivered through products and services during the work week; a living laboratory for experiencing the integration of faith and work among congregants; and revenue streams that can supplement tithes and offerings.",
      "Beyond this, At Work on Purpose is dreaming of a citywide network of local churches in Cincinnati, focused on faith-based enterprises that seamlessly integrate business and ministry — what we call BIZNISTRY® — to establish a citywide network prototype that sparks similar efforts across the country. Dream with us for your city.",
    ],
  },
  {
    slug: "spiritual-triangulation",
    title: "Spiritual Triangulation: Good Things Come in Threes",
    date: "2010-05-05",
    sourceUrl: "https://atworkonpurpose.org/spiritual-triangulation-good-things-come-in-threes/",
    excerpt:
      "Colossians 3:23–24 holds three themes: purpose, authority, and reward.",
    body: [
      "Within Colossians 3:23–24, we find three themes that empower us to triangulate our way to greater spiritual significance at work. This is the significance we can find in any job, at any point in our careers.",
      "Purpose. “Whatever you do, work at it with all your heart.” Every kind of work can be spiritually significant if we approach it in God’s way. The world asks what you do and where you work. God is interested in the who and the how: who you are serving, right in front of you, and how you are serving to his glory.",
      "Authority. “As working for the Lord, not for men.” God is our ultimate boss. When his standards and an employer’s standards do not mesh, bring the issue forward clearly and constructively. Most employers will work toward a resolution. In the rare case they will not, find a different employer.",
      "Reward. “You will receive an inheritance from the Lord as a reward.” God’s reward is not a raise. It is faithfulness, and a future of working alongside him. Good things come in threes.",
    ],
  },
  {
    slug: "big-hairy-audacious-god-sized-goals",
    title: "Big Hairy Audacious God-Sized Goals",
    date: "2011-01-06",
    sourceUrl: "https://atworkonpurpose.org/big-hairy-audacious-god-sized-goals/",
    excerpt:
      "A workplace BHAG leaves out the starting point. Ask God for the goal.",
    body: [
      "In the workplace, our version of a New Year’s resolution is often called a Big Hairy Audacious Goal. There’s nothing wrong with a big goal, but it leaves out the most important starting point: God. We can aspire to big goals. As Christians we should strive for godly goals.",
      "Many working Christians assume that godly goals are somehow less significant in workplace terms. Nothing could be farther from the truth. Ephesians 3:20–21 says God is able to do immeasurably more than all we ask or imagine, according to his power at work within us.",
      "This year, ask God for big goals, even God-sized goals. If they are in line with his will, he will want to move them forward. Work faithfully, and persevere as he unfolds the timing.",
    ],
  },
  {
    slug: "a-voice-in-the-wilderness",
    title: "Faith at Work: A Voice in the Wilderness?",
    date: "2009-07-23",
    sourceUrl: "https://atworkonpurpose.org/faith-at-work-a-voice-in-the-wilderness/",
    excerpt:
      "The world’s formula is passion, performance, and profitability. God’s formula is different.",
    body: [
      "At work, when you speak or act in faith, do you feel like a voice in the wilderness? Have you built God’s plan into your work?",
      "Jeremiah 29:11 is a purposeful declaration: plans to prosper you and not to harm you, plans to give you hope and a future. Our work purpose belongs to God. Loving Mondays is about loving God enough to surrender our work plans for his.",
      "The world’s formula for work purpose is passion plus performance plus profitability. Each is necessary. None is sufficient. Passion can be misdirected. Performance can serve the wrong thing. Profitability can become the goal instead of provision.",
      "God’s formula takes the best of those three and replaces the rest: perception, perseverance, and perspective. Paul perceived God’s passions, persevered through rejection, and kept a perspective that God’s economy runs deeper than profitability. That is the sweet spot.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
