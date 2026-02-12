// Single source of truth for card content
// Edit this file to add, remove, or update cards on the dashboard

const dashboardData = {
  repos: [
    {
      title: "mytools page",
      description: "A static dashboard showcasing my GitHub repositories and favorite development tools, built with Primer CSS for a clean, GitHub-like interface.",
      href: "https://github.com/yourusername/mytools-page"
    },
    {
      title: "awesome-project",
      description: "A collection of useful utilities and helpers for modern web development. Includes TypeScript support and comprehensive documentation.",
      href: "https://github.com/yourusername/awesome-project"
    },
    {
      title: "data-viz-library",
      description: "Interactive data visualization components built with D3.js. Provides reusable charts and graphs with responsive design.",
      href: "https://github.com/yourusername/data-viz-library"
    },
    {
      title: "cli-tool-suite",
      description: "Command-line tools for developers, featuring file processing, code generation, and project scaffolding capabilities.",
      href: "https://github.com/yourusername/cli-tool-suite"
    }
  ],
  tools: [
    {
      title: "Visual Studio Code",
      description: "Powerful, lightweight code editor with excellent extension ecosystem. My primary development environment for all projects.",
      href: "https://code.visualstudio.com/"
    },
    {
      title: "GitHub Copilot",
      description: "AI-powered code completion that helps write better code faster. Integrates seamlessly with VS Code and other editors.",
      href: "https://github.com/features/copilot"
    },
    {
      title: "Postman",
      description: "Comprehensive API development platform for designing, testing, and documenting RESTful APIs with team collaboration features.",
      href: "https://www.postman.com/"
    },
    {
      title: "Figma",
      description: "Collaborative interface design tool for creating mockups, prototypes, and design systems with real-time team collaboration.",
      href: "https://www.figma.com/"
    }
  ]
};

// Make data available globally
window.dashboardData = dashboardData;
