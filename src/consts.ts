export const SITE = {
  name: "滕浩 Teng Hao",
  shortName: "滕浩",
  title: "资深工程师 · 架构师 · 技术 Leader",
  subtitle: "24 年金融科技经验 · 银行 / 企业级平台 / 全链路交付",
  tagline: "在工程、架构与项目交付的交汇处,持续构建可靠的企业级平台。",
  email: "tenghao@primeton.com",
  phone: "+86 136 0179 8952",
  location: "上海 · 可远程",
  status: "在职 · 普元信息技术",
  // 暂时先不放出第三方链接,等用户提供
  social: {
    github: "",
    linkedin: ""
  }
} as const;

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Writing", href: "#writing" },
  { label: "Speaking", href: "#speaking" },
  { label: "Contact", href: "#contact" }
] as const;
