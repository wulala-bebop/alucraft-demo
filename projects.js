// 项目模板数据
const projectData = [
    {
        id: 1,
        title: "经典相框",
        desc: "适用于照片装裱，支持自定义内页尺寸",
        imageColor: "#e0f2fe",
        stats: { views: 1234, likes: 89 },
        params: [
            { id: "inner_w", name: "内页宽度", min: 100, max: 500, val: 300, unit: "mm" },
            { id: "inner_h", name: "内页高度", min: 100, max: 700, val: 400, unit: "mm" },
            { id: "margin", name: "边距", min: 5, max: 30, val: 15, unit: "mm" }
        ],
        calculate: function(params) {
            const w = params.inner_w + params.margin * 2;
            const h = params.inner_h + params.margin * 2;
            return [
                { name: "铝型材-横向", spec: `${w}mm`, qty: 2, note: "上下边框" },
                { name: "铝型材-纵向", spec: `${h}mm`, qty: 2, note: "左右边框" },
                { name: "玻璃面板", spec: `${params.inner_w}×${params.inner_h}mm`, qty: 1, note: "" },
                { name: "背板", spec: `${params.inner_w}×${params.inner_h}mm`, qty: 1, note: "密度板" },
                { name: "挂钩", spec: "标准", qty: 2, note: "" }
            ];
        }
    },
    {
        id: 2,
        title: "展示画框",
        desc: "艺术画作展示，加厚边框设计",
        imageColor: "#fef3c7",
        stats: { views: 856, likes: 62 },
        params: [
            { id: "inner_w", name: "画芯宽度", min: 200, max: 800, val: 500, unit: "mm" },
            { id: "inner_h", name: "画芯高度", min: 200, max: 1000, val: 700, unit: "mm" },
            { id: "margin", name: "边框宽度", min: 20, max: 50, val: 30, unit: "mm" }
        ],
        calculate: function(params) {
            const w = params.inner_w + params.margin * 2;
            const h = params.inner_h + params.margin * 2;
            return [
                { name: "加厚铝型材-横", spec: `${w}mm`, qty: 2, note: "40×20mm规格" },
                { name: "加厚铝型材-竖", spec: `${h}mm`, qty: 2, note: "40×20mm规格" },
                { name: "亚克力面板", spec: `${params.inner_w}×${params.inner_h}mm`, qty: 1, note: "3mm厚" },
                { name: "卡纸衬板", spec: `${params.inner_w}×${params.inner_h}mm`, qty: 1, note: "" },
                { name: "角码", spec: "L型", qty: 4, note: "加固用" }
            ];
        }
    }
];
