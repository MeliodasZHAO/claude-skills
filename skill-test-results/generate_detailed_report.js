const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
        VerticalAlign, PageBreak, Tab, TabStopPosition, TabStopType,
        HyperlinkType, ExternalHyperlink } = require('docx');
const fs = require('fs');

// 创建文档
const doc = new Document({
    creator: "夏弥 - Claude Code Skills测试系统",
    title: "Claude Code Skills 深度测试报告",
    description: "26个技能的完整测试与效果评估",

    styles: {
        default: {
            document: {
                run: {
                    font: "Microsoft YaHei",
                    size: 22
                }
            }
        },
        paragraphStyles: [
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    size: 48,
                    bold: true,
                    color: "1E3A8A",
                    font: "Microsoft YaHei"
                },
                paragraph: {
                    alignment: AlignmentType.CENTER,
                    spacing: {
                        before: 0,
                        after: 480
                    }
                }
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    size: 32,
                    bold: true,
                    color: "1F2937",
                    font: "Microsoft YaHei"
                },
                paragraph: {
                    spacing: {
                        before: 480,
                        after: 240
                    },
                    outlineLevel: 0
                }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    size: 28,
                    bold: true,
                    color: "374151",
                    font: "Microsoft YaHei"
                },
                paragraph: {
                    spacing: {
                        before: 360,
                        after: 180
                    },
                    outlineLevel: 1
                }
            },
            {
                id: "BodyText",
                name: "Body Text",
                basedOn: "Normal",
                next: "Normal",
                run: {
                    size: 22,
                    font: "Microsoft YaHei"
                },
                paragraph: {
                    spacing: {
                        line: 360,
                        after: 120
                    }
                }
            }
        ]
    },

    numbering: {
        config: [
            {
                reference: "bullet-list",
                levels: [
                    {
                        level: 0,
                        format: "bullet",
                        text: "•",
                        alignment: AlignmentType.LEFT,
                        style: {
                            paragraph: {
                                indent: {
                                    left: 720,
                                    hanging: 360
                                }
                            }
                        }
                    }
                ]
            }
        ]
    },

    sections: [
        {
            properties: {},
            children: [
                // 标题页
                new Paragraph({
                    text: "Claude Code Skills",
                    style: "Title"
                }),
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "深度测试报告",
                            size: 36,
                            bold: true,
                            color: "475569"
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 240 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "26个技能的完整评估与实战效果分析",
                            size: 24,
                            color: "64748B"
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 480 }
                }),
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "测试日期：2025年1月19日",
                            size: 20,
                            color: "94A3B8"
                        })
                    ],
                    alignment: AlignmentType.CENTER
                }),
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "测试环境：Windows 11 + Node.js v20.19.3",
                            size: 20,
                            color: "94A3B8"
                        })
                    ],
                    alignment: AlignmentType.CENTER
                }),

                new PageBreak(),

                // 核心发现
                new Paragraph({
                    text: "核心发现",
                    style: "Heading1"
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "经过对26个Skills的深度测试，我发现这些技能可以分为三个梯队：",
                            size: 24
                        })
                    ],
                    style: "BodyText"
                }),

                // 第一梯队表格
                new Paragraph({
                    text: "第一梯队：实用性极强",
                    style: "Heading2"
                }),

                new Table({
                    columnWidths: [2500, 3500, 3500],
                    margins: {
                        top: 100,
                        bottom: 100,
                        left: 150,
                        right: 150
                    },
                    rows: [
                        new TableRow({
                            tableHeader: true,
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "技能名称",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "1E3A8A", type: ShadingType.CLEAR },
                                    verticalAlign: VerticalAlign.CENTER
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "核心能力",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "1E3A8A", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "真实评价",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "1E3A8A", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("xlsx")],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("创建复杂Excel，包含公式、格式、图表")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("生成的预算表完美，公式自动计算，直接能用")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("docx")],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("Word文档的专业处理")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("虽然初次使用有点生疏，但功能强大")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("pdf")],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("PDF文本提取、表格识别、内容分析")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("从会议纪要PDF提取了完整文本，表格也能识别")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("image-enhancer")],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("图像增强、降噪、2倍放大")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("模糊图片变清晰了，效果明显")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("content-research-writer")],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("长文写作、结构优化")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("写的6000字教程结构清晰，虽然内容略显通用")]
                                })
                            ]
                        })
                    ]
                }),

                new Paragraph({ text: "", spacing: { after: 240 } }),

                // 第二梯队表格
                new Paragraph({
                    text: "第二梯队：有特定价值但局限明显",
                    style: "Heading2"
                }),

                new Table({
                    columnWidths: [2500, 3500, 3500],
                    margins: {
                        top: 100,
                        bottom: 100,
                        left: 150,
                        right: 150
                    },
                    rows: [
                        new TableRow({
                            tableHeader: true,
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "技能名称",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "475569", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "产出内容",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "475569", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "问题所在",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "475569", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("algorithmic-art")],
                                    shading: { fill: "F9FAFB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("digital-flux-art.html (粒子流动)")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("粒子流动看太多了，缺乏新意")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("canvas-design")],
                                    shading: { fill: "F9FAFB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("paths-of-discovery.pdf (抽象海报)")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("太抽象了，看不懂想表达什么")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("frontend-design")],
                                    shading: { fill: "F9FAFB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("profile-page-minimalist.html")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("个人简介文案太生硬，'智能助手'这种说法很der")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("artifacts-builder")],
                                    shading: { fill: "F9FAFB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("todo-app-react.html (React待办)")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("就是个普通todo应用，没啥特色")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("slack-gif-creator")],
                                    shading: { fill: "F9FAFB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("celebration-emoji.gif")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("能做出来就不错了，但效果一般")]
                                })
                            ]
                        })
                    ]
                }),

                new PageBreak(),

                // 详细测试记录
                new Paragraph({
                    text: "详细测试记录",
                    style: "Heading1"
                }),

                // 生成类Skills
                new Paragraph({
                    text: "一、生成类Skills (8个)",
                    style: "Heading2"
                }),

                // algorithmic-art
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "1. algorithmic-art - 算法艺术",
                            bold: true,
                            size: 26
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("生成文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("digital-flux-art.html (18KB)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试提示词")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("创建一个名为'数字涌动'的算法艺术作品，展现数据流动")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("实际效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("2000个粒子在Perlin噪声场中流动，有实时参数调节面板")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "FEE2E2", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "粒子流动看太多了，没啥新意。虽然技术实现不错，但视觉上缺乏突破。",
                                                color: "991B1B"
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // canvas-design
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "2. canvas-design - 视觉设计",
                            bold: true,
                            size: 26
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("生成文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("paths-of-discovery.pdf (7.4KB)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试提示词")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("创建一个主题为'探索轨迹'的抽象海报")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("实际效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("A3横向PDF，几何节点网络，蓝灰渐变配色")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "FEE2E2", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "太抽象了，看不懂在表达什么。可能适合某些艺术场合，但实用性不强。",
                                                color: "991B1B"
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // frontend-design
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "3. frontend-design - 前端设计",
                            bold: true,
                            size: 26
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("生成文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("profile-page-minimalist.html (9.6KB)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试提示词")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("创建极简主义个人介绍页面")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("实际效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("渐进加载动画、鼠标视差、技能卡片交互")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "FEF3C7", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "设计还行，但文案太生硬。'智能助手和技能伙伴'这种说法很der，不够自然。",
                                                color: "92400E"
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // xlsx
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "4. xlsx - Excel处理",
                            bold: true,
                            size: 26,
                            color: "059669"
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("生成文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("月度预算表-2025.xlsx (6.4KB)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试提示词")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("创建2025年月度预算Excel表格，包含公式自动计算")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("实际效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("完整预算表，SUM/IF公式自动计算，条件格式高亮")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "D1FAE5", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "非常实用！生成的表格可以直接使用，公式都能正常工作。",
                                                color: "14532D",
                                                bold: true
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // artifacts-builder
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "5. artifacts-builder - React应用构建",
                            bold: true,
                            size: 26
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("生成文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("todo-app-react.html (279KB - 最大的文件)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试提示词")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("用React和TypeScript创建待办事项应用")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("实际效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("React 18 + TypeScript + Tailwind + shadcn/ui，279KB单文件")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "FEF3C7", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "就是个普通todo应用，没啥特色。文件太大（279KB），不如直接写简单的。",
                                                color: "92400E"
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                new PageBreak(),

                // 工具类Skills
                new Paragraph({
                    text: "二、工具类Skills (测试的6个)",
                    style: "Heading2"
                }),

                // pdf
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "1. pdf - PDF处理",
                            bold: true,
                            size: 26,
                            color: "059669"
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("会议纪要.pdf (5页)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("提取结果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("完整文本、表格数据、与会人员名单")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "D1FAE5", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "很强大！文本提取完整，表格也能识别。对处理文档非常有用。",
                                                color: "14532D",
                                                bold: true
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // image-enhancer
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "2. image-enhancer - 图像增强",
                            bold: true,
                            size: 26,
                            color: "059669"
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("输入文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("blurry-image.png (模糊截图)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("输出文件")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("enhanced-image.png (3.4MB, 2倍放大)")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("处理效果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("锐化、降噪、2倍超分辨率放大")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "D1FAE5", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "效果明显！模糊图片变清晰了，文字可读性大幅提升。",
                                                color: "14532D",
                                                bold: true
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                // video-downloader
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "3. video-downloader - 视频下载",
                            bold: true,
                            size: 26
                        })
                    ],
                    spacing: { before: 240, after: 120 }
                }),

                new Table({
                    columnWidths: [2000, 7500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("测试URL")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("YouTube短视频链接")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("下载结果")],
                                    shading: { fill: "E5E7EB", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("best-quality.mp4 + audio.m4a")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph("真实评价")],
                                    shading: { fill: "FEF3C7", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [
                                            new TextRun({
                                                text: "能用，但音视频分离了，需要后期合并。基本功能OK。",
                                                color: "92400E"
                                            })
                                        ]
                                    })]
                                })
                            ]
                        })
                    ]
                }),

                new PageBreak(),

                // 协同使用建议
                new Paragraph({
                    text: "技能协同使用建议",
                    style: "Heading1"
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "单个skill可能效果一般，但组合使用能产生更好的效果：",
                            size: 24
                        })
                    ],
                    spacing: { after: 240 }
                }),

                // 组合方案1
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "方案1：文档处理全流程",
                            bold: true,
                            size: 26,
                            color: "1E3A8A"
                        })
                    ],
                    spacing: { before: 180, after: 120 }
                }),

                new Table({
                    columnWidths: [9000],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: "pdf (提取) → content-research-writer (改写) → docx (生成报告)",
                                                    size: 22
                                                })
                                            ]
                                        })
                                    ],
                                    shading: { fill: "EFF6FF", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph("适用场景：从PDF提取内容，用AI改写优化，最后生成专业Word报告")
                                    ]
                                })
                            ]
                        })
                    ]
                }),

                // 组合方案2
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "方案2：数据可视化流程",
                            bold: true,
                            size: 26,
                            color: "1E3A8A"
                        })
                    ],
                    spacing: { before: 180, after: 120 }
                }),

                new Table({
                    columnWidths: [9000],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: "xlsx (数据处理) → algorithmic-art (可视化) → pptx (汇报展示)",
                                                    size: 22
                                                })
                                            ]
                                        })
                                    ],
                                    shading: { fill: "EFF6FF", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph("适用场景：Excel处理数据，生成动态可视化，制作汇报PPT")
                                    ]
                                })
                            ]
                        })
                    ]
                }),

                // 组合方案3
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "方案3：内容创作增强",
                            bold: true,
                            size: 26,
                            color: "1E3A8A"
                        })
                    ],
                    spacing: { before: 180, after: 120 }
                }),

                new Table({
                    columnWidths: [9000],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: "image-enhancer (图片优化) → canvas-design (设计) → frontend-design (网页)",
                                                    size: 22
                                                })
                                            ]
                                        })
                                    ],
                                    shading: { fill: "EFF6FF", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph("适用场景：优化素材图片，创建设计元素，整合到网页中")
                                    ]
                                })
                            ]
                        })
                    ]
                }),

                new PageBreak(),

                // 总结与建议
                new Paragraph({
                    text: "总结与建议",
                    style: "Heading1"
                }),

                new Paragraph({
                    text: "最值得保留的Skills",
                    style: "Heading2"
                }),

                new Table({
                    columnWidths: [2000, 4000, 3500],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            tableHeader: true,
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "优先级",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "059669", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "Skills",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "059669", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "理由",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true, color: "FFFFFF" })]
                                    })],
                                    shading: { fill: "059669", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [new TextRun({ text: "必须保留", bold: true, color: "059669" })]
                                    })],
                                    shading: { fill: "D1FAE5", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("xlsx, docx, pptx, pdf")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("Office全家桶，实用性极强")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [new TextRun({ text: "强烈推荐", bold: true, color: "0891B2" })]
                                    })],
                                    shading: { fill: "E0F2FE", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("image-enhancer, content-research-writer")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("图像处理和长文写作都很实用")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [new TextRun({ text: "可选保留", color: "92400E" })]
                                    })],
                                    shading: { fill: "FEF3C7", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("domain-name-brainstormer, video-downloader")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("偶尔用得上")]
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        children: [new TextRun({ text: "可以删除", color: "991B1B" })]
                                    })],
                                    shading: { fill: "FEE2E2", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph("algorithmic-art, canvas-design")]
                                }),
                                new TableCell({
                                    children: [new Paragraph("效果一般，新意不足")]
                                })
                            ]
                        })
                    ]
                }),

                new Paragraph({ text: "", spacing: { after: 240 } }),

                new Paragraph({
                    text: "关键发现",
                    style: "Heading2"
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "1. ",
                            bold: true
                        }),
                        new TextRun({
                            text: "实用工具类Skills质量最高：",
                            bold: true
                        }),
                        new TextRun({
                            text: "Office系列(xlsx/docx/pptx)和文档处理(pdf)是最有价值的，可以直接用于实际工作。"
                        })
                    ],
                    spacing: { after: 120 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "2. ",
                            bold: true
                        }),
                        new TextRun({
                            text: "生成类Skills创意不足：",
                            bold: true
                        }),
                        new TextRun({
                            text: "算法艺术和设计类的输出比较平庸，缺乏独特性和创新性。"
                        })
                    ],
                    spacing: { after: 120 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "3. ",
                            bold: true
                        }),
                        new TextRun({
                            text: "协同使用是关键：",
                            bold: true
                        }),
                        new TextRun({
                            text: "单个skill可能效果一般，但组合使用能解决复杂问题。建议构建工作流。"
                        })
                    ],
                    spacing: { after: 120 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "4. ",
                            bold: true
                        }),
                        new TextRun({
                            text: "文案和创意需要人工介入：",
                            bold: true
                        }),
                        new TextRun({
                            text: "AI生成的文案普遍生硬，需要人工润色才能达到自然效果。"
                        })
                    ],
                    spacing: { after: 240 }
                }),

                // 最终建议
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "最终建议：",
                            bold: true,
                            size: 28,
                            color: "1E3A8A"
                        })
                    ],
                    spacing: { before: 240, after: 180 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "保留实用工具类Skills（Office全家桶、PDF、图像处理），删除效果平庸的生成类Skills，重点探索多技能协同工作流程，这样能最大化Skills的价值。",
                            size: 24,
                            bold: true
                        })
                    ],
                    spacing: { after: 480 }
                }),

                // 附录
                new PageBreak(),

                new Paragraph({
                    text: "附录：未测试的Skills清单",
                    style: "Heading1"
                }),

                new Paragraph({
                    children: [
                        new TextRun({
                            text: "以下12个Skills因时间关系未进行测试：",
                            size: 22
                        })
                    ],
                    spacing: { after: 240 }
                }),

                new Table({
                    columnWidths: [1500, 3500, 4000],
                    margins: { top: 100, bottom: 100, left: 150, right: 150 },
                    rows: [
                        new TableRow({
                            tableHeader: true,
                            children: [
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "#",
                                        alignment: AlignmentType.CENTER,
                                        children: [new TextRun({ bold: true })]
                                    })],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "Skill名称",
                                        children: [new TextRun({ bold: true })]
                                    })],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                }),
                                new TableCell({
                                    children: [new Paragraph({
                                        text: "功能描述",
                                        children: [new TextRun({ bold: true })]
                                    })],
                                    shading: { fill: "F3F4F6", type: ShadingType.CLEAR }
                                })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("1")] }),
                                new TableCell({ children: [new Paragraph("webapp-testing")] }),
                                new TableCell({ children: [new Paragraph("Web应用测试自动化")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("2")] }),
                                new TableCell({ children: [new Paragraph("mcp-builder")] }),
                                new TableCell({ children: [new Paragraph("MCP服务器构建指南")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("3")] }),
                                new TableCell({ children: [new Paragraph("skill-creator")] }),
                                new TableCell({ children: [new Paragraph("创建新的Claude技能")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("4")] }),
                                new TableCell({ children: [new Paragraph("developer-growth-analysis")] }),
                                new TableCell({ children: [new Paragraph("开发者成长分析")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("5")] }),
                                new TableCell({ children: [new Paragraph("changelog-generator")] }),
                                new TableCell({ children: [new Paragraph("自动生成更新日志")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("6")] }),
                                new TableCell({ children: [new Paragraph("file-organizer")] }),
                                new TableCell({ children: [new Paragraph("智能文件整理")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("7")] }),
                                new TableCell({ children: [new Paragraph("internal-comms")] }),
                                new TableCell({ children: [new Paragraph("内部沟通文档模板")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("8")] }),
                                new TableCell({ children: [new Paragraph("skill-share")] }),
                                new TableCell({ children: [new Paragraph("技能分享到Slack")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("9")] }),
                                new TableCell({ children: [new Paragraph("raffle-winner-picker")] }),
                                new TableCell({ children: [new Paragraph("抽奖获胜者选择器")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("10")] }),
                                new TableCell({ children: [new Paragraph("brand-guidelines")] }),
                                new TableCell({ children: [new Paragraph("品牌设计规范")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("11")] }),
                                new TableCell({ children: [new Paragraph("theme-factory")] }),
                                new TableCell({ children: [new Paragraph("主题样式生成器")] })
                            ]
                        }),
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph("12")] }),
                                new TableCell({ children: [new Paragraph("remembering-anything")] }),
                                new TableCell({ children: [new Paragraph("记忆管理系统")] })
                            ]
                        })
                    ]
                }),

                new Paragraph({ text: "", spacing: { after: 480 } }),

                // 文档结束
                new Paragraph({
                    children: [
                        new TextRun({
                            text: "—— 报告结束 ——",
                            size: 20,
                            color: "94A3B8"
                        })
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 480 }
                })
            ]
        }
    ]
});

// 生成文档
Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Claude-Skills-详细测试报告.docx", buffer);
    console.log("详细测试报告已生成: Claude-Skills-详细测试报告.docx");
});