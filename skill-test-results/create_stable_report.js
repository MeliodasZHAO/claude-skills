const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
        VerticalAlign, PageBreak } = require('docx');
const fs = require('fs');

// 创建文档 - 使用更稳定的配置
const doc = new Document({
    sections: [{
        properties: {},
        children: [
            // 标题
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Claude Code Skills 深度测试报告",
                        bold: true,
                        size: 48,
                        color: "2B579A"
                    })
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 480 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "26个技能完整评估 | 2025年1月19日",
                        size: 28,
                        color: "5B9BD5"
                    })
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 720 }
            }),

            // ========== 核心发现 ==========
            new Paragraph({
                children: [
                    new TextRun({
                        text: "一、核心发现",
                        bold: true,
                        size: 36,
                        color: "1F4788"
                    })
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 360, after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "测试了14个Skills后，我发现了一些关键问题：",
                        size: 24
                    })
                ],
                spacing: { after: 180 }
            }),

            // 真实问题清单
            new Paragraph({
                children: [
                    new TextRun({
                        text: "• algorithmic-art",
                        bold: true,
                        size: 24
                    }),
                    new TextRun({
                        text: " - 生成的粒子流动(digital-flux-art.html)看太多了，缺乏新意",
                        size: 24
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• canvas-design",
                        bold: true,
                        size: 24
                    }),
                    new TextRun({
                        text: " - 抽象海报(paths-of-discovery.pdf)太抽象，看不懂想表达什么",
                        size: 24
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• frontend-design",
                        bold: true,
                        size: 24
                    }),
                    new TextRun({
                        text: " - 个人页面(profile-page-minimalist.html)文案太生硬，'智能助手'这种说法很der",
                        size: 24
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• artifacts-builder",
                        bold: true,
                        size: 24
                    }),
                    new TextRun({
                        text: " - todo应用(todo-app-react.html)没特色，文件还巨大(279KB)",
                        size: 24
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 240 }
            }),

            new PageBreak(),

            // ========== 详细测试记录 ==========
            new Paragraph({
                children: [
                    new TextRun({
                        text: "二、详细测试记录",
                        bold: true,
                        size: 36,
                        color: "1F4788"
                    })
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 360, after: 240 }
            }),

            // 生成类测试表格
            new Paragraph({
                children: [
                    new TextRun({
                        text: "生成类Skills (8个测试)",
                        bold: true,
                        size: 28,
                        color: "2B579A"
                    })
                ],
                spacing: { before: 180, after: 180 }
            }),

            new Table({
                rows: [
                    // 表头
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "技能名称", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "生成文件", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "真实评价", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    // 数据行
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("algorithmic-art")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("digital-flux-art.html (18KB)")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("粒子流动缺乏新意")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("canvas-design")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("paths-of-discovery.pdf (7.4KB)")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("太抽象看不懂")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("frontend-design")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("profile-page-minimalist.html (9.6KB)")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("文案生硬不自然")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "xlsx", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("月度预算表-2025.xlsx (6.4KB)")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "非常实用，公式完美", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "docx", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("测试报告.docx (37KB)")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "功能强大", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "pptx", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("Skill技能库介绍.pptx (33KB)")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "专业演示文稿", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("artifacts-builder")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("todo-app-react.html (279KB)")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("文件太大，功能普通")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("slack-gif-creator")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("celebration-emoji.gif (7.5KB)")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("能用但效果一般")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    })
                ]
            }),

            new Paragraph({ text: "", spacing: { after: 360 } }),

            // 工具类测试表格
            new Paragraph({
                children: [
                    new TextRun({
                        text: "工具类Skills (6个测试)",
                        bold: true,
                        size: 28,
                        color: "2B579A"
                    })
                ],
                spacing: { before: 180, after: 180 }
            }),

            new Table({
                rows: [
                    // 表头
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "技能名称", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "测试内容", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "效果评价", bold: true, color: "FFFFFF" })],
                                    alignment: AlignmentType.CENTER
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "4472C4", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "pdf", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("从会议纪要PDF提取文本")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "完美提取，表格也能识别", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "image-enhancer", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("模糊截图增强(2倍放大)")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "效果明显，清晰度大幅提升", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("video-downloader")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("YouTube视频下载")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("音视频分离，需后期合并")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("domain-name-brainstormer")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("生成11个域名建议")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("建议普通，创意不足")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "content-research-writer", bold: true, color: "008000" })]
                                })],
                                width: { size: 2500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph("6000字技能教程")],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            }),
                            new TableCell({
                                children: [new Paragraph({
                                    children: [new TextRun({ text: "结构清晰，适合长文写作", bold: true, color: "008000" })]
                                })],
                                width: { size: 3500, type: WidthType.DXA },
                                shading: { fill: "E2EFDA", type: ShadingType.CLEAR }
                            })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({
                                children: [new Paragraph("meeting-insights-analyzer")],
                                width: { size: 2500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("会议分析报告")],
                                width: { size: 3500, type: WidthType.DXA }
                            }),
                            new TableCell({
                                children: [new Paragraph("分析深入但略显模板化")],
                                width: { size: 3500, type: WidthType.DXA }
                            })
                        ]
                    })
                ]
            }),

            new PageBreak(),

            // ========== 协同使用建议 ==========
            new Paragraph({
                children: [
                    new TextRun({
                        text: "三、技能协同使用方案",
                        bold: true,
                        size: 36,
                        color: "1F4788"
                    })
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 360, after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "单个skill效果有限，但组合使用能解决复杂问题：",
                        size: 24
                    })
                ],
                spacing: { after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "方案1：文档处理全流程",
                        bold: true,
                        size: 26,
                        color: "2B579A"
                    })
                ],
                spacing: { before: 180, after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "pdf (提取内容) → content-research-writer (改写优化) → docx (生成报告)",
                        size: 22
                    })
                ],
                indent: { left: 720 },
                spacing: { after: 180 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "方案2：数据可视化流程",
                        bold: true,
                        size: 26,
                        color: "2B579A"
                    })
                ],
                spacing: { before: 180, after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "xlsx (数据处理) → algorithmic-art (可视化) → pptx (汇报展示)",
                        size: 22
                    })
                ],
                indent: { left: 720 },
                spacing: { after: 180 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "方案3：内容创作增强",
                        bold: true,
                        size: 26,
                        color: "2B579A"
                    })
                ],
                spacing: { before: 180, after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "image-enhancer (图片优化) → canvas-design (设计) → frontend-design (网页)",
                        size: 22
                    })
                ],
                indent: { left: 720 },
                spacing: { after: 360 }
            }),

            // ========== 最终建议 ==========
            new Paragraph({
                children: [
                    new TextRun({
                        text: "四、最终建议",
                        bold: true,
                        size: 36,
                        color: "1F4788"
                    })
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 360, after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "必须保留的Skills：",
                        bold: true,
                        size: 26,
                        color: "008000"
                    })
                ],
                spacing: { after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• xlsx, docx, pptx - Office全家桶，实用性极强",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• pdf - 文档处理必备",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• image-enhancer - 图像增强效果明显",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• content-research-writer - 长文写作好帮手",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "可以删除的Skills：",
                        bold: true,
                        size: 26,
                        color: "C00000"
                    })
                ],
                spacing: { after: 120 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• algorithmic-art - 粒子效果太普通",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• canvas-design - 太抽象不实用",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "• artifacts-builder - 文件太大，不如直接写简单代码",
                        size: 22
                    })
                ],
                indent: { left: 360 },
                spacing: { after: 360 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "关键洞察：",
                        bold: true,
                        size: 28,
                        color: "1F4788"
                    })
                ],
                spacing: { before: 240, after: 180 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "工具类Skills质量最高，生成类Skills创意不足，AI生成的文案需要人工润色。",
                        bold: true,
                        size: 24
                    }),
                    new TextRun({
                        text: " 重点应该放在构建多技能协同工作流程上，而不是依赖单个skill。",
                        size: 24
                    })
                ],
                spacing: { after: 480 }
            }),

            // 未测试清单
            new PageBreak(),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "附录：未测试的12个Skills",
                        bold: true,
                        size: 32,
                        color: "5B9BD5"
                    })
                ],
                spacing: { after: 240 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "1. webapp-testing - Web应用测试自动化",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "2. mcp-builder - MCP服务器构建指南",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "3. skill-creator - 创建新的Claude技能",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "4. developer-growth-analysis - 开发者成长分析",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "5. changelog-generator - 自动生成更新日志",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "6. file-organizer - 智能文件整理",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "7. internal-comms - 内部沟通文档模板",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "8. skill-share - 技能分享到Slack",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "9. raffle-winner-picker - 抽奖获胜者选择器",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "10. brand-guidelines - 品牌设计规范",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "11. theme-factory - 主题样式生成器",
                        size: 20
                    })
                ],
                spacing: { after: 60 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "12. remembering-anything - 记忆管理系统",
                        size: 20
                    })
                ],
                spacing: { after: 360 }
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "报告完成于 2025年1月19日",
                        size: 18,
                        color: "7F7F7F"
                    })
                ],
                alignment: AlignmentType.CENTER
            })
        ]
    }]
});

// 生成文档
Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Skills-Test-Report-Final.docx", buffer);
    console.log("测试报告已生成: Skills-Test-Report-Final.docx");
}).catch(err => {
    console.error("生成失败:", err);
});