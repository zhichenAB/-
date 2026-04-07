import { Package, MapPin, Clock, User, CheckCircle2, XCircle, Search, Filter, ArrowRight, Info } from "lucide-react";

export type ItemStatus = "in_stock" | "borrowed";

export interface Item {
  id: string;
  name: string;
  category: "medicine" | "umbrella" | "other";
  status: ItemStatus;
  borrower?: string;
  borrowTime?: string;
}

export interface Cabinet {
  id: string;
  name: string;
  location: string;
  description: string;
  items: Item[];
}

export const MOCK_CABINETS: Cabinet[] = [
  {
    id: "cab-1",
    name: "图书馆东侧应急柜",
    location: "图书馆一楼大厅东侧",
    description: "主要存放常用药品及雨具",
    items: [
      { id: "item-1", name: "感冒灵颗粒", category: "medicine", status: "in_stock" },
      { id: "item-2", name: "创可贴 (10片装)", category: "medicine", status: "borrowed", borrower: "张同学", borrowTime: "2024-04-06 19:30" },
      { id: "item-3", name: "全自动雨伞", category: "umbrella", status: "in_stock" },
      { id: "item-4", name: "全自动雨伞", category: "umbrella", status: "in_stock" },
    ],
  },
  {
    id: "cab-2",
    name: "第一教学楼应急柜",
    location: "一教正门入口处",
    description: "提供基础医疗包及雨伞",
    items: [
      { id: "item-5", name: "布洛芬缓释胶囊", category: "medicine", status: "in_stock" },
      { id: "item-6", name: "全自动雨伞", category: "umbrella", status: "borrowed", borrower: "李同学", borrowTime: "2024-04-06 21:15" },
      { id: "item-7", name: "碘伏棉签", category: "medicine", status: "in_stock" },
    ],
  },
  {
    id: "cab-3",
    name: "学生宿舍5号楼柜",
    location: "5号楼宿管站旁",
    description: "24小时开放，包含急救物资",
    items: [
      { id: "item-8", name: "全自动雨伞", category: "umbrella", status: "in_stock" },
      { id: "item-9", name: "全自动雨伞", category: "umbrella", status: "in_stock" },
      { id: "item-10", name: "体温计", category: "medicine", status: "in_stock" },
    ],
  },
];
