/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Package, 
  MapPin, 
  Clock, 
  User, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  ArrowRight, 
  Info,
  ChevronRight,
  LayoutDashboard,
  History,
  Bell
} from "lucide-react";
import { MOCK_CABINETS, Cabinet, Item } from "./constants";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "history">("dashboard");
  const [selectedCabinet, setSelectedCabinet] = useState<Cabinet | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCabinets = useMemo(() => {
    return MOCK_CABINETS.filter(cab => 
      cab.name.includes(searchQuery) || 
      cab.location.includes(searchQuery) ||
      cab.items.some(item => item.name.includes(searchQuery))
    );
  }, [searchQuery]);

  const allBorrowingRecords = useMemo(() => {
    const records: { cabinetName: string; item: Item }[] = [];
    MOCK_CABINETS.forEach(cab => {
      cab.items.forEach(item => {
        if (item.status === "borrowed") {
          records.push({ cabinetName: cab.name, item });
        }
      });
    });
    return records.sort((a, b) => (b.item.borrowTime || "").localeCompare(a.item.borrowTime || ""));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <Package size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">校园应急物资共享</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Campus Emergency Hub</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden shadow-sm">
              <img 
                src="https://picsum.photos/seed/user/100/100" 
                alt="User" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 导航切换 */}
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-fit">
            <button 
              onClick={() => { setActiveTab("dashboard"); setSelectedCabinet(null); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "dashboard" ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <LayoutDashboard size={18} />
              物资看板
            </button>
            <button 
              onClick={() => { setActiveTab("history"); setSelectedCabinet(null); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "history" ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <History size={18} />
              借用记录
            </button>
          </div>

          {activeTab === "dashboard" && !selectedCabinet && (
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="搜索点位或物资名称..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
              />
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "dashboard" ? (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {selectedCabinet ? (
                <div className="space-y-6">
                  <button 
                    onClick={() => setSelectedCabinet(null)}
                    className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors group"
                  >
                    <ArrowRight className="rotate-180 transition-transform group-hover:-translate-x-1" size={16} />
                    返回点位列表
                  </button>
                  
                  <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">{selectedCabinet.name}</h2>
                        <div className="mt-1 flex items-center gap-2 text-slate-500">
                          <MapPin size={16} />
                          <span className="text-sm">{selectedCabinet.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 border border-emerald-100">
                          {selectedCabinet.items.filter(i => i.status === "in_stock").length} 件在柜
                        </div>
                        <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600 border border-amber-100">
                          {selectedCabinet.items.filter(i => i.status === "borrowed").length} 件离柜
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {selectedCabinet.items.map((item) => (
                        <div 
                          key={item.id}
                          className="group relative overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm border border-slate-100">
                              {item.category === "medicine" ? (
                                <span className="text-xl">💊</span>
                              ) : item.category === "umbrella" ? (
                                <span className="text-xl">☂️</span>
                              ) : (
                                <Package size={20} className="text-slate-400" />
                              )}
                            </div>
                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              item.status === "in_stock" 
                                ? "bg-emerald-100 text-emerald-700" 
                                : "bg-amber-100 text-amber-700"
                            }`}>
                              {item.status === "in_stock" ? (
                                <><CheckCircle2 size={10} /> 在柜</>
                              ) : (
                                <><XCircle size={10} /> 离柜</>
                              )}
                            </span>
                          </div>
                          
                          <div className="mt-4">
                            <h3 className="font-bold text-slate-900">{item.name}</h3>
                            {item.status === "borrowed" ? (
                              <div className="mt-2 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                  <User size={12} />
                                  <span>借用人: {item.borrower}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                  <Clock size={12} />
                                  <span>时间: {item.borrowTime}</span>
                                </div>
                              </div>
                            ) : (
                              <p className="mt-2 text-xs text-slate-400">随时可借用，请爱惜物资</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCabinets.length > 0 ? (
                    filteredCabinets.map((cabinet) => (
                      <motion.div
                        layoutId={cabinet.id}
                        key={cabinet.id}
                        onClick={() => setSelectedCabinet(cabinet)}
                        className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5"
                      >
                        <div className="flex items-start justify-between">
                          <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                            <MapPin size={24} />
                          </div>
                          <ChevronRight className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                        </div>
                        
                        <div className="mt-6">
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{cabinet.name}</h3>
                          <p className="mt-1 text-sm text-slate-500 line-clamp-1">{cabinet.location}</p>
                        </div>
                        
                        <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
                          <div className="flex -space-x-2">
                            {cabinet.items.slice(0, 3).map((item, idx) => (
                              <div 
                                key={idx} 
                                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs shadow-sm"
                                title={item.name}
                              >
                                {item.category === "medicine" ? "💊" : "☂️"}
                              </div>
                            ))}
                            {cabinet.items.length > 3 && (
                              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-200 text-[10px] font-bold text-slate-600">
                                +{cabinet.items.length - 3}
                              </div>
                            )}
                          </div>
                          <span className="text-xs font-semibold text-slate-400">
                            {cabinet.items.filter(i => i.status === "in_stock").length} 可用
                          </span>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400">
                      <Search size={48} className="mb-4 opacity-20" />
                      <p>未找到匹配的点位或物资</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
                <h2 className="font-bold text-slate-900">实时借用记录</h2>
                <p className="text-xs text-slate-500 mt-1">记录全校范围内最近的物资变动情况</p>
              </div>
              
              <div className="divide-y divide-slate-100">
                {allBorrowingRecords.length > 0 ? (
                  allBorrowingRecords.map((record, idx) => (
                    <div key={idx} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                          <Clock size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            <span className="text-blue-600">{record.item.borrower}</span> 借走了 <span className="text-slate-600">{record.item.name}</span>
                          </p>
                          <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {record.cabinetName}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {record.item.borrowTime}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="hidden sm:block">
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold text-amber-700">
                          借用中
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <History size={48} className="mb-4 opacity-20" />
                    <p>暂无正在借用的记录</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 底部信息 */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2 mb-4">
            <div className="h-1 w-8 rounded-full bg-blue-600"></div>
            <div className="h-1 w-4 rounded-full bg-blue-200"></div>
            <div className="h-1 w-2 rounded-full bg-blue-100"></div>
          </div>
          <p className="text-sm text-slate-400">© 2024 校园应急物资共享平台 · 助力智慧校园建设</p>
          <div className="mt-6 flex justify-center gap-8">
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-blue-600 transition-colors">使用指南</a>
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-blue-600 transition-colors">反馈建议</a>
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-blue-600 transition-colors">联系管理</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
