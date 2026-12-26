// 全站统一配置中心：修改站名、副标题或新增 App，仅需编辑此文件
window.SITE_CONFIG = {
  brandName: "Zero Makes",
  brandEn: "",
  brandMark: "Z",
  tagline: "自己用得上，也许你也用得着。",
  intro: "平时喜欢折腾、摆弄一些解决日常痛点的实用小工具。这里收录的每一款 App 都是我自己每天在用、顺手做出来的——统一坚持本地优先、体量克制、零广告零埋点，欢迎自取或一起完善。",
  githubOrg: "https://github.com/XiangYu-BD",
  copyrightOwner: "Zero Makes",
  apps: [
    {
      id: "suiji",
      name: "随记 Suiji",
      subtitle: "Android 自动记账",
      version: "v0.1.0",
      status: "已发布",
      platform: "Android 10+",
      size: "3.7 MB",
      license: "GPL-3.0",
      icon: "随",
      accent: "#10B981",
      gradient: "linear-gradient(135deg, #10B981, #1E6BF1)",
      tagline: "钱花了，账也记好了。",
      desc: "100% 本地离线运行的原生安卓自动记账：端侧智能分类、跨品牌类灵动岛可拖动倒计时胶囊、退款自动冲抵、报销/AA 分摊、多维报表与 WebDAV 自主备份。",
      highlights: ["端侧离线分类", "可拖动倒计时胶囊", "退款自动冲抵", "WebDAV 自主备份"],
      detailPath: "./suiji/",
      detailPathFromSub: "./",
      downloadUrl: "https://github.com/XiangYu-BD/suiji/releases/download/v0.1.0/suiji-v0.1.0-release.apk",
      repoUrl: "https://github.com/XiangYu-BD/suiji",
      coming: false
    },
    {
      id: "next-tool",
      name: "下一个实用工具",
      subtitle: "筹备中",
      version: "Soon",
      status: "孵化中",
      platform: "Android / Desktop",
      size: "极轻体量",
      license: "Open Source",
      icon: "+",
      accent: "#64748B",
      gradient: "linear-gradient(135deg, #475569, #334155)",
      tagline: "持续打磨下一个解决真实痛点的小工具。",
      desc: "同样遵循「本地优先、体量克制、开箱即用」原则。每完成一个自己天天在用的好工具，就会第一时间开源并上架到这里。",
      highlights: ["本地优先", "零广告无订阅", "源码公开可审计"],
      detailPath: null,
      detailPathFromSub: null,
      downloadUrl: null,
      repoUrl: "https://github.com/XiangYu-BD",
      coming: true
    }
  ]
};
