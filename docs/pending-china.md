# 中国发射事件 · 人工待审清单

> 本文件由 `scripts/merge-data.js` 自动生成：**Launch Library 发现的中国发射事件一律不自动入库**，
> 只在此列出建议字段值，需人工核实后手工写入 `data.js` 的 EVENTS。
> 原因：LL 对中国任务覆盖不全且字段质量不稳定，自动合并有误污染风险。
> 核实完成后请删除对应条目，保持清单为空即表示无积压。
## 2026-09-02 自动同步（2 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-6a-g60-polar-05` | G60 Polar-05 | 2026-09-05 | 长征六号改/甲（cz6a） | 海南商业航天发射场 | 国发 | intl | 18 | Success |
| `long-march-5b-guowang-low-20` | Guowang Low-20 | 2026-10-03 | 长征五号（cz5） | 文昌航天发射场·101号工位 | 国发 | intl | 0 | TBD |

### 逐条建议字段值

- **G60 Polar-05**（`long-march-6a-g60-polar-05`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-05` / `2026-09-05`，时刻：`13:00`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`G60 Polar-05 ×18`
  - 卫星数 satCount：`18`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Guowang Low-20**（`long-march-5b-guowang-low-20`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-03` / `2026-10-03`，时刻：`—`
  - 火箭 rkKey：`cz5`（长征五号）
  - 载荷 pl：`Guowang Low-20`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`
## 2026-11-11 自动同步（98 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-12-satnet-leo-group-29` | SatNet LEO Group 29 | 2026-11-09 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `ceres-2-4-satellites` | 4 satellites | 2026-11-07 | 谷神星二号（gsc2） | 酒泉卫星发射中心 | 商发 | intl | 4 | Success |
| `long-march-2c-yaogan-51-07-to-09` | Yaogan 51-07 to 09 | 2026-11-05 | 长征二号丙（cz2c） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |
| `kinetica-2-spacesail-polar-group-17` | SpaceSail Polar Group #17 | 2026-11-03 | 力箭二号（lz2） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-28` | SatNet LEO Group 28 | 2026-10-25 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-4b-yaogan-53-07-to-0956-19-to-21` | Yaogan 53-07 to 09/56-19 to 21 | 2026-10-24 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-6a-yaogan-50-03` | Yaogan 50-03 | 2026-10-23 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `ceres-1s-xiguang-4-01` | Xiguang-4 01 | 2026-10-21 | Ceres-1S（未收录） | Haiyang Oriental Spaceport | 商发 | intl | 25 | Success |
| `zhuque-2e-block-2-10-satellites` | 10 satellites | 2026-10-14 | Zhuque-2E Block 2（未收录） | 酒泉卫星发射中心 | 商发 | intl | 10 | Success |
| `long-march-12-satnet-leo-group-27` | SatNet LEO Group 27 | 2026-10-10 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-yaogan-40-group-04` | Yaogan 40 Group 04 | 2026-09-24 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-26` | SatNet LEO Group 26 | 2026-09-23 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `kinetica-1-9-satellites-2` | 9 satellites | 2026-09-20 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 9 | Success |
| `long-march-2d-piesat-2-13-16` | PIESAT-2 13-16 | 2026-09-19 | 长征二号丁（cz2d） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |
| `kuaizhou-11-spacety-51-52` | SpaceTY-51 & 52 | 2026-09-17 | 快舟十一号（kz11） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-12-satnet-leo-group-25` | SatNet LEO Group 25 | 2026-09-17 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `gravity-1-spacesail-polar-group-16` | SpaceSail Polar Group #16 | 2026-09-16 | 引力一号（yyl1） | Haiyang Oriental Spaceport | 商发 | intl | 0 | Success |
| `zhuque-2e-block-2-spacesail-polar-group-15` | SpaceSail Polar Group #15 | 2026-09-15 | Zhuque-2E Block 2（未收录） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-4b-yaogan-53-01-to-0356-01-to-03` | Yaogan 53-01 to 03/56-01 to 03 | 2026-09-10 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `pallas-1-demo-flight` | Demo Flight | 2026-09-01 | 智神星一号（zs1） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-6c-7-satellites` | 7 satellites | 2026-08-25 | 长征六号丙（cz6c） | 太原卫星发射中心·9A工位 | 国发 | intl | 7 | Success |
| `zhuque-3-honghu-03` | Honghu-03 | 2026-08-19 | 朱雀三号（zq3） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-2c-satellite-for-earth-observation-seo` | Satellite for Earth Observation (SEO) | 2026-08-17 | 长征二号丙（cz2c） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |
| `long-march-12-satnet-leo-group-24` | SatNet LEO Group 24 | 2026-08-16 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `long-march-7a-chinasat-4b` | ChinaSat 4B | 2026-08-10 | 长征七号甲（cz7a） | 文昌航天发射场 | 国发 | intl | 0 | Failure |
| `smart-dragon-3-ose-hs-01-02` | OSE HS-01 & 02 | 2026-08-05 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-23` | SatNet LEO Group 23 | 2026-08-04 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-tjsw-27a-b` | TJSW-27A & B | 2026-07-30 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-7a-tianlian-3-01` | Tianlian 3-01 | 2026-07-29 | 长征七号甲（cz7a） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `kinetica-1-5-satellites-3` | 5 satellites | 2026-07-24 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 5 | Success |
| `long-march-3be-tianlian-2-06` | Tianlian 2-06 | 2026-07-23 | 长征三号乙（cz3b） | 西昌卫星发射中心·2号工位 | 国发 | intl | 0 | Success |
| `gravity-1-9-satellites` | 9 satellites | 2026-07-22 | 引力一号（yyl1） | Haiyang Oriental Spaceport | 商发 | intl | 9 | Success |
| `long-march-10b-demo-flight` | Demo Flight | 2026-07-10 | Long March 10B（未收录） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `long-march-8a-spacesail-polar-group-14` | SpaceSail Polar Group #14 | 2026-07-05 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-spacesail-polar-group-13` | SpaceSail Polar Group #13 | 2026-07-04 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-4b-haiyang-2e` | Haiyang 2E | 2026-07-02 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-7a-tjsw-26a` | TJSW-26A | 2026-06-23 | 长征七号甲（cz7a） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `kuaizhou-11-centispace-1-group-05` | CentiSpace-1 Group 05 | 2026-06-17 | 快舟十一号（kz11） | 酒泉卫星发射中心 | 商发 | intl | 160 | Success |
| `long-march-12-satnet-leo-group-22` | SatNet LEO Group 22 | 2026-06-17 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `long-march-3be-shijian-31` | Shijian 31 | 2026-06-16 | 长征三号乙（cz3b） | 西昌卫星发射中心·2号工位 | 国发 | intl | 0 | Success |
| `kinetica-1-8-x-jilin-1-2` | 8 x Jilin-1 | 2026-06-15 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-5-tjsw-25` | TJSW-25 | 2026-06-11 | 长征五号（cz5） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `zhuque-2e-block-2-2-x-satnet-dtc-test-satellites` | 2 x SatNet DTC test satellites | 2026-06-09 | Zhuque-2E Block 2（未收录） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-8-spacesail-polar-group-12` | SpaceSail Polar Group #12 | 2026-06-05 | 长征八号（cz8） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-spacesail-polar-group-11` | SpaceSail Polar Group #11 | 2026-06-04 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-12b-demo-flight-spacesail-polar-group-1` | Demo Flight (SpaceSail Polar Group #10) | 2026-06-01 | 长征十二号乙（cz12b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-2d-4-x-satnet-test-satellites-3` | 4 x SatNet test satellites | 2026-05-31 | 长征二号丁（cz2d） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |
| `long-march-7a-tjsw-24` | TJSW-24 | 2026-05-27 | 长征七号甲（cz7a） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `long-march-2fg-shenzhou-23` | Shenzhou 23 | 2026-05-24 | 长征二号F（cz2f） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-8-spacesail-polar-group-9` | SpaceSail Polar Group #9 | 2026-05-17 | 长征八号（cz8） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `kinetica-1-5-satellites-2` | 5 satellites | 2026-05-15 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 5 | Success |
| `zhuque-2e-block-2-mass-simulator` | Mass Simulator | 2026-05-14 | Zhuque-2E Block 2（未收录） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-6a-spacesail-polar-group-8` | SpaceSail Polar Group #8 | 2026-05-12 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-7-tianzhou-10` | Tianzhou-10 | 2026-05-11 | 长征七号（cz7） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `long-march-6-prsc-eo3` | PRSC-EO3 | 2026-04-25 | 长征六号（cz6） | 太原卫星发射中心·16号工位 | 国发 | intl | 0 | Success |
| `long-march-2d-4-x-satnet-test-satellites-2` | 4 x SatNet test satellites | 2026-04-24 | 长征二号丁（cz2d） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |
| `long-march-4c-daqi-2-aems` | Daqi-2 (AEMS) | 2026-04-17 | 长征四号丙（cz4c） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `kinetica-1-8-x-jilin-1` | 8 x Jilin-1 | 2026-04-14 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `smart-dragon-3-satnet-test-satellite-2` | SatNet test satellite | 2026-04-11 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 0 | Success |
| `long-march-6a-satnet-leo-group-21` | SatNet LEO Group 21 | 2026-04-09 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-8-spacesail-polar-group-7` | SpaceSail Polar Group #7 | 2026-04-07 | 长征八号（cz8） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `tianlong-3-demo-flight` | Demo Flight | 2026-04-03 | Tianlong-3（未收录） | 酒泉卫星发射中心 | 商发 | intl | 0 | Failure |
| `kinetica-2-demo-flight-qingzhou-prototype-spacecra` | Demo Flight (Qingzhou Prototype Spacecraft) | 2026-03-30 | 力箭二号（lz2） | 酒泉卫星发射中心 | 商发 | intl | 3 | Success |
| `long-march-2cyz-1s-shiyan-33` | Shiyan 33 | 2026-03-27 | Long March 2C/YZ-1S（未收录） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-2d-superview-neo-2-05-06` | SuperView Neo 2-05 & 06 | 2026-03-26 | 长征二号丁（cz2d） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |
| `smart-dragon-3-10-x-centispace-1-2` | 10 x CentiSpace-1 | 2026-03-22 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 160 | Success |
| `kuaizhou-11-8-satellites` | 8 satellites | 2026-03-16 | 快舟十一号（kz11） | 酒泉卫星发射中心 | 商发 | intl | 8 | Success |
| `long-march-6a-yaogan-50-02` | Yaogan 50-02 | 2026-03-15 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-2d-shiyan-30-03-04` | Shiyan 30 03-04 | 2026-03-13 | 长征二号丁（cz2d） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-20` | SatNet LEO Group 20 | 2026-03-13 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `smart-dragon-3-prsc-eo2-6-satellites` | PRSC-EO2 & 6 satellites | 2026-02-12 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 6 | Success |
| `long-march-2fg-chinese-reusable-space-vehicle-4` | Chinese Reusable Space Vehicle | 2026-02-07 | 长征二号F（cz2f） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-2c-alsat-3b` | AlSat 3B | 2026-01-31 | 长征二号丙（cz2c） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-12-satnet-leo-group-19` | SatNet LEO Group 19 | 2026-01-19 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `ceres-2-demo-flight` | Demo Flight | 2026-01-17 | 谷神星二号（gsc2） | 酒泉卫星发射中心 | 商发 | intl | 0 | Failure |
| `long-march-3be-shijian-32` | Shijian 32 | 2026-01-17 | 长征三号乙（cz3b） | 西昌卫星发射中心·2号工位 | 国发 | intl | 0 | Failure |
| `ceres-1s-tianqi-37-40` | Tianqi 37-40 | 2026-01-16 | Ceres-1S（未收录） | Haiyang Oriental Spaceport | 商发 | intl | 0 | Success |
| `long-march-2c-alsat-3a` | AlSat 3A | 2026-01-15 | 长征二号丙（cz2c） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-18` | SatNet LEO Group 18 | 2026-01-13 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-yaogan-50-01` | Yaogan 50-01 | 2026-01-13 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-7a-shijian-29-a-b` | Shijian 29 A-B | 2025-12-31 | 长征七号甲（cz7a） | 文昌航天发射场 | 国发 | intl | 2 | Success |
| `long-march-4b-tianhui-7` | Tianhui 7 | 2025-12-30 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-3be-fengyun-4c` | Fengyun-4C | 2025-12-27 | 长征三号乙（cz3b） | 西昌卫星发射中心·2号工位 | 国发 | intl | 0 | Success |
| `long-march-8a-satnet-leo-group-17` | SatNet LEO Group 17 | 2025-12-26 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-12a-demo-flight` | Demo Flight | 2025-12-23 | 长征十二号甲（cz12a） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-5-tjsw-23` | TJSW-23 | 2025-12-20 | 长征五号（cz5） | 文昌航天发射场 | 国发 | intl | 0 | Success |
| `long-march-4b-ziyuan-3-04` | Ziyuan-3-04 | 2025-12-16 | 长征四号乙（cz4b） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |
| `kuaizhou-11-dear-5` | DEAR-5 | 2025-12-13 | 快舟十一号（kz11） | 酒泉卫星发射中心 | 商发 | intl | 0 | Success |
| `long-march-12-satnet-leo-group-16` | SatNet LEO Group 16 | 2025-12-12 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |
| `kinetica-1-9-satellites` | 9 satellites | 2025-12-10 | 力箭一号（lz1） | 酒泉卫星发射中心 | 商发 | intl | 9 | Success |
| `long-march-3be-tjsw-22` | TJSW-22 | 2025-12-09 | 长征三号乙（cz3b） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |
| `long-march-4b-yaogan-47` | Yaogan 47 | 2025-12-09 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |
| `long-march-6a-satnet-leo-group-15` | SatNet LEO Group 15 | 2025-12-09 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |
| `long-march-2d-unknown-payload` | Unknown Payload | 2026-11-11 | 长征二号丁（cz2d） | 酒泉卫星发射中心 | 国发 | intl | 0 | Go |
| `kuaizhou-11-unknown-payload` | Unknown Payload | 2026-11-13 | 快舟十一号（kz11） | 酒泉卫星发射中心 | 商发 | intl | 0 | Go |
| `long-march-8a-satnet-leo-group-tbd` | SatNet LEO Group TBD? | 2026-11-20 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | TBC |
| `long-march-12-satnet-leo-group-tbd` | SatNet LEO Group TBD? | 2026-11-24 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | TBC |
| `long-march-2fg-shenzhou-24` | Shenzhou 24 | 2026-11-25 | 长征二号F（cz2f） | 酒泉卫星发射中心 | 国发 | intl | 0 | TBD |

### 逐条建议字段值

- **SatNet LEO Group 29**（`long-march-12-satnet-leo-group-29`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-09` / `2026-11-09`，时刻：`04:24`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 29`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **4 satellites**（`ceres-2-4-satellites`）
  - 服务商：Galactic Energy → 建议 ty=`商发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-07` / `2026-11-07`，时刻：`07:37`
  - 火箭 rkKey：`gsc2`（谷神星二号）
  - 载荷 pl：`4 satellites ×4`
  - 卫星数 satCount：`4`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 51-07 to 09**（`long-march-2c-yaogan-51-07-to-09`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-05` / `2026-11-06`，时刻：`23:58`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`Yaogan 51-07 to 09`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #17**（`kinetica-2-spacesail-polar-group-17`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-03` / `2026-11-03`，时刻：`08:15`
  - 火箭 rkKey：`lz2`（力箭二号）
  - 载荷 pl：`SpaceSail Polar Group #17`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 28**（`long-march-8a-satnet-leo-group-28`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-25` / `2026-10-25`，时刻：`10:03`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 28`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 53-07 to 09/56-19 to 21**（`long-march-4b-yaogan-53-07-to-0956-19-to-21`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-24` / `2026-10-24`，时刻：`03:25`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Yaogan 53-07 to 09/56-19 to 21`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 50-03**（`long-march-6a-yaogan-50-03`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-23` / `2026-10-23`，时刻：`18:15`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 50-03`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Xiguang-4 01**（`ceres-1s-xiguang-4-01`）
  - 服务商：Galactic Energy → 建议 ty=`商发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-21` / `2026-10-21`，时刻：`11:39`
  - 火箭 rkKey：`未收录，需补 glossary`（Ceres-1S）
  - 载荷 pl：`Xiguang-4 01 ×25`
  - 卫星数 satCount：`25`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **10 satellites**（`zhuque-2e-block-2-10-satellites`）
  - 服务商：LandSpace → 建议 ty=`商发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-14` / `2026-10-14`，时刻：`19:40`
  - 火箭 rkKey：`未收录，需补 glossary`（Zhuque-2E Block 2）
  - 载荷 pl：`10 satellites ×10`
  - 卫星数 satCount：`10`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 27**（`long-march-12-satnet-leo-group-27`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m10-?`（需人工定序号）
  - 日期 s/e：`2026-10-10` / `2026-10-10`，时刻：`03:27`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 27`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 40 Group 04**（`long-march-6a-yaogan-40-group-04`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-24` / `2026-09-24`，时刻：`16:46`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 40 Group 04`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 26**（`long-march-8a-satnet-leo-group-26`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-23` / `2026-09-23`，时刻：`21:32`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 26`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **9 satellites**（`kinetica-1-9-satellites-2`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-20` / `2026-09-20`，时刻：`12:03`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`9 satellites ×9`
  - 卫星数 satCount：`9`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **PIESAT-2 13-16**（`long-march-2d-piesat-2-13-16`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-19` / `2026-09-19`，时刻：`18:50`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`PIESAT-2 13-16`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceTY-51 & 52**（`kuaizhou-11-spacety-51-52`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-17` / `2026-09-17`，时刻：`10:40`
  - 火箭 rkKey：`kz11`（快舟十一号）
  - 载荷 pl：`SpaceTY-51 & 52`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 25**（`long-march-12-satnet-leo-group-25`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-17` / `2026-09-17`，时刻：`08:32`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 25`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #16**（`gravity-1-spacesail-polar-group-16`）
  - 服务商：Orienspace Technology → 建议 ty=`商发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-16` / `2026-09-16`，时刻：`06:00`
  - 火箭 rkKey：`yyl1`（引力一号）
  - 载荷 pl：`SpaceSail Polar Group #16`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #15**（`zhuque-2e-block-2-spacesail-polar-group-15`）
  - 服务商：LandSpace → 建议 ty=`商发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-15` / `2026-09-15`，时刻：`14:26`
  - 火箭 rkKey：`未收录，需补 glossary`（Zhuque-2E Block 2）
  - 载荷 pl：`SpaceSail Polar Group #15`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 53-01 to 03/56-01 to 03**（`long-march-4b-yaogan-53-01-to-0356-01-to-03`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-10` / `2026-09-10`，时刻：`17:00`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Yaogan 53-01 to 03/56-01 to 03`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`pallas-1-demo-flight`）
  - 服务商：Galactic Energy → 建议 ty=`商发`
  - 建议 id：`m-m9-?`（需人工定序号）
  - 日期 s/e：`2026-09-01` / `2026-09-01`，时刻：`10:00`
  - 火箭 rkKey：`zs1`（智神星一号）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **7 satellites**（`long-march-6c-7-satellites`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-25` / `2026-08-25`，时刻：`11:21`
  - 火箭 rkKey：`cz6c`（长征六号丙）
  - 载荷 pl：`7 satellites ×7`
  - 卫星数 satCount：`7`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Honghu-03**（`zhuque-3-honghu-03`）
  - 服务商：LandSpace → 建议 ty=`商发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-19` / `2026-08-19`，时刻：`07:35`
  - 火箭 rkKey：`zq3`（朱雀三号）
  - 载荷 pl：`Honghu-03`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Satellite for Earth Observation (SEO)**（`long-march-2c-satellite-for-earth-observation-seo`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-17` / `2026-08-17`，时刻：`11:02`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`Satellite for Earth Observation (SEO)`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 24**（`long-march-12-satnet-leo-group-24`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-16` / `2026-08-16`，时刻：`12:10`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 24`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **ChinaSat 4B**（`long-march-7a-chinasat-4b`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-10` / `2026-08-10`，时刻：`20:02`
  - 火箭 rkKey：`cz7a`（长征七号甲）
  - 载荷 pl：`ChinaSat 4B`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Failure → 建议 st=`fail`

- **OSE HS-01 & 02**（`smart-dragon-3-ose-hs-01-02`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-05` / `2026-08-05`，时刻：`10:38`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`OSE HS-01 & 02`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 23**（`long-march-8a-satnet-leo-group-23`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m8-?`（需人工定序号）
  - 日期 s/e：`2026-08-04` / `2026-08-04`，时刻：`16:52`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 23`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-27A & B**（`long-march-6a-tjsw-27a-b`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-30` / `2026-07-30`，时刻：`09:00`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`TJSW-27A & B`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Tianlian 3-01**（`long-march-7a-tianlian-3-01`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-29` / `2026-07-29`，时刻：`19:50`
  - 火箭 rkKey：`cz7a`（长征七号甲）
  - 载荷 pl：`Tianlian 3-01`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **5 satellites**（`kinetica-1-5-satellites-3`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-24` / `2026-07-24`，时刻：`07:33`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`5 satellites ×5`
  - 卫星数 satCount：`5`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Tianlian 2-06**（`long-march-3be-tianlian-2-06`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-23` / `2026-07-23`，时刻：`20:00`
  - 火箭 rkKey：`cz3b`（长征三号乙）
  - 载荷 pl：`Tianlian 2-06`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **9 satellites**（`gravity-1-9-satellites`）
  - 服务商：Orienspace Technology → 建议 ty=`商发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-22` / `2026-07-22`，时刻：`10:54`
  - 火箭 rkKey：`yyl1`（引力一号）
  - 载荷 pl：`9 satellites ×9`
  - 卫星数 satCount：`9`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`long-march-10b-demo-flight`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-10` / `2026-07-10`，时刻：`12:15`
  - 火箭 rkKey：`未收录，需补 glossary`（Long March 10B）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #14**（`long-march-8a-spacesail-polar-group-14`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-05` / `2026-07-05`，时刻：`21:43`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SpaceSail Polar Group #14`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #13**（`long-march-6a-spacesail-polar-group-13`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-04` / `2026-07-04`，时刻：`17:30`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`SpaceSail Polar Group #13`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Haiyang 2E**（`long-march-4b-haiyang-2e`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m7-?`（需人工定序号）
  - 日期 s/e：`2026-07-02` / `2026-07-02`，时刻：`07:46`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Haiyang 2E`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-26A**（`long-march-7a-tjsw-26a`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-23` / `2026-06-23`，时刻：`10:10`
  - 火箭 rkKey：`cz7a`（长征七号甲）
  - 载荷 pl：`TJSW-26A`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **CentiSpace-1 Group 05**（`kuaizhou-11-centispace-1-group-05`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-17` / `2026-06-17`，时刻：`11:58`
  - 火箭 rkKey：`kz11`（快舟十一号）
  - 载荷 pl：`CentiSpace-1 Group 05 ×160`
  - 卫星数 satCount：`160`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 22**（`long-march-12-satnet-leo-group-22`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-17` / `2026-06-17`，时刻：`10:44`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 22`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Shijian 31**（`long-march-3be-shijian-31`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-16` / `2026-06-16`，时刻：`17:45`
  - 火箭 rkKey：`cz3b`（长征三号乙）
  - 载荷 pl：`Shijian 31`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **8 x Jilin-1**（`kinetica-1-8-x-jilin-1-2`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-15` / `2026-06-15`，时刻：`11:44`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`8 x Jilin-1`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-25**（`long-march-5-tjsw-25`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-11` / `2026-06-11`，时刻：`15:30`
  - 火箭 rkKey：`cz5`（长征五号）
  - 载荷 pl：`TJSW-25`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **2 x SatNet DTC test satellites**（`zhuque-2e-block-2-2-x-satnet-dtc-test-satellites`）
  - 服务商：LandSpace → 建议 ty=`商发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-09` / `2026-06-09`，时刻：`16:23`
  - 火箭 rkKey：`未收录，需补 glossary`（Zhuque-2E Block 2）
  - 载荷 pl：`2 x SatNet DTC test satellites`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #12**（`long-march-8-spacesail-polar-group-12`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-05` / `2026-06-05`，时刻：`14:34`
  - 火箭 rkKey：`cz8`（长征八号）
  - 载荷 pl：`SpaceSail Polar Group #12`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #11**（`long-march-6a-spacesail-polar-group-11`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-04` / `2026-06-04`，时刻：`19:39`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`SpaceSail Polar Group #11`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight (SpaceSail Polar Group #10)**（`long-march-12b-demo-flight-spacesail-polar-group-1`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m6-?`（需人工定序号）
  - 日期 s/e：`2026-06-01` / `2026-06-01`，时刻：`16:40`
  - 火箭 rkKey：`cz12b`（长征十二号乙）
  - 载荷 pl：`Demo Flight (SpaceSail Polar Group #10)`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **4 x SatNet test satellites**（`long-march-2d-4-x-satnet-test-satellites-3`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-31` / `2026-05-31`，时刻：`02:07`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`4 x SatNet test satellites`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-24**（`long-march-7a-tjsw-24`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-27` / `2026-05-27`，时刻：`00:16`
  - 火箭 rkKey：`cz7a`（长征七号甲）
  - 载荷 pl：`TJSW-24`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Shenzhou 23**（`long-march-2fg-shenzhou-23`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-24` / `2026-05-24`，时刻：`23:08`
  - 火箭 rkKey：`cz2f`（长征二号F）
  - 载荷 pl：`Shenzhou 23`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #9**（`long-march-8-spacesail-polar-group-9`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-17` / `2026-05-17`，时刻：`22:42`
  - 火箭 rkKey：`cz8`（长征八号）
  - 载荷 pl：`SpaceSail Polar Group #9`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **5 satellites**（`kinetica-1-5-satellites-2`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-15` / `2026-05-15`，时刻：`12:33`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`5 satellites ×5`
  - 卫星数 satCount：`5`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Mass Simulator**（`zhuque-2e-block-2-mass-simulator`）
  - 服务商：LandSpace → 建议 ty=`商发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-14` / `2026-05-14`，时刻：`11:00`
  - 火箭 rkKey：`未收录，需补 glossary`（Zhuque-2E Block 2）
  - 载荷 pl：`Mass Simulator`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #8**（`long-march-6a-spacesail-polar-group-8`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-12` / `2026-05-12`，时刻：`19:59`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`SpaceSail Polar Group #8`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Tianzhou-10**（`long-march-7-tianzhou-10`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m5-?`（需人工定序号）
  - 日期 s/e：`2026-05-11` / `2026-05-11`，时刻：`08:14`
  - 火箭 rkKey：`cz7`（长征七号）
  - 载荷 pl：`Tianzhou-10`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **PRSC-EO3**（`long-march-6-prsc-eo3`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-25` / `2026-04-25`，时刻：`20:15`
  - 火箭 rkKey：`cz6`（长征六号）
  - 载荷 pl：`PRSC-EO3`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **4 x SatNet test satellites**（`long-march-2d-4-x-satnet-test-satellites-2`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-24` / `2026-04-24`，时刻：`14:35`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`4 x SatNet test satellites`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Daqi-2 (AEMS)**（`long-march-4c-daqi-2-aems`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-17` / `2026-04-17`，时刻：`12:10`
  - 火箭 rkKey：`cz4c`（长征四号丙）
  - 载荷 pl：`Daqi-2 (AEMS)`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **8 x Jilin-1**（`kinetica-1-8-x-jilin-1`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-14` / `2026-04-14`，时刻：`12:03`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`8 x Jilin-1`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet test satellite**（`smart-dragon-3-satnet-test-satellite-2`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-11` / `2026-04-11`，时刻：`19:32`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`SatNet test satellite`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 21**（`long-march-6a-satnet-leo-group-21`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-09` / `2026-04-09`，时刻：`03:38`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`SatNet LEO Group 21`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SpaceSail Polar Group #7**（`long-march-8-spacesail-polar-group-7`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-07` / `2026-04-07`，时刻：`21:32`
  - 火箭 rkKey：`cz8`（长征八号）
  - 载荷 pl：`SpaceSail Polar Group #7`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`tianlong-3-demo-flight`）
  - 服务商：Space Pioneer → 建议 ty=`商发`
  - 建议 id：`m-m4-?`（需人工定序号）
  - 日期 s/e：`2026-04-03` / `2026-04-03`，时刻：`12:17`
  - 火箭 rkKey：`未收录，需补 glossary`（Tianlong-3）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Failure → 建议 st=`fail`

- **Demo Flight (Qingzhou Prototype Spacecraft)**（`kinetica-2-demo-flight-qingzhou-prototype-spacecra`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-30` / `2026-03-30`，时刻：`19:00`
  - 火箭 rkKey：`lz2`（力箭二号）
  - 载荷 pl：`Demo Flight (Qingzhou Prototype Spacecraft) ×3`
  - 卫星数 satCount：`3`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Shiyan 33**（`long-march-2cyz-1s-shiyan-33`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-27` / `2026-03-27`，时刻：`12:11`
  - 火箭 rkKey：`未收录，需补 glossary`（Long March 2C/YZ-1S）
  - 载荷 pl：`Shiyan 33`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SuperView Neo 2-05 & 06**（`long-march-2d-superview-neo-2-05-06`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-26` / `2026-03-26`，时刻：`06:51`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`SuperView Neo 2-05 & 06`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **10 x CentiSpace-1**（`smart-dragon-3-10-x-centispace-1-2`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-22` / `2026-03-22`，时刻：`23:49`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`10 x CentiSpace-1 ×160`
  - 卫星数 satCount：`160`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **8 satellites**（`kuaizhou-11-8-satellites`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-16` / `2026-03-16`，时刻：`12:12`
  - 火箭 rkKey：`kz11`（快舟十一号）
  - 载荷 pl：`8 satellites ×8`
  - 卫星数 satCount：`8`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 50-02**（`long-march-6a-yaogan-50-02`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-15` / `2026-03-15`，时刻：`21:22`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 50-02`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Shiyan 30 03-04**（`long-march-2d-shiyan-30-03-04`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-13` / `2026-03-13`，时刻：`06:33`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`Shiyan 30 03-04`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 20**（`long-march-8a-satnet-leo-group-20`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m3-?`（需人工定序号）
  - 日期 s/e：`2026-03-13` / `2026-03-13`，时刻：`03:48`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 20`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **PRSC-EO2 & 6 satellites**（`smart-dragon-3-prsc-eo2-6-satellites`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`m-m2-?`（需人工定序号）
  - 日期 s/e：`2026-02-12` / `2026-02-12`，时刻：`14:37`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`PRSC-EO2 & 6 satellites ×6`
  - 卫星数 satCount：`6`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Chinese Reusable Space Vehicle**（`long-march-2fg-chinese-reusable-space-vehicle-4`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m2-?`（需人工定序号）
  - 日期 s/e：`2026-02-07` / `2026-02-07`，时刻：`11:58`
  - 火箭 rkKey：`cz2f`（长征二号F）
  - 载荷 pl：`Chinese Reusable Space Vehicle`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **AlSat 3B**（`long-march-2c-alsat-3b`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-31` / `2026-01-31`，时刻：`12:01`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`AlSat 3B`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 19**（`long-march-12-satnet-leo-group-19`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-19` / `2026-01-19`，时刻：`15:48`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 19`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`ceres-2-demo-flight`）
  - 服务商：Galactic Energy → 建议 ty=`商发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-17` / `2026-01-17`，时刻：`12:08`
  - 火箭 rkKey：`gsc2`（谷神星二号）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Failure → 建议 st=`fail`

- **Shijian 32**（`long-march-3be-shijian-32`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-17` / `2026-01-17`，时刻：`00:55`
  - 火箭 rkKey：`cz3b`（长征三号乙）
  - 载荷 pl：`Shijian 32`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Failure → 建议 st=`fail`

- **Tianqi 37-40**（`ceres-1s-tianqi-37-40`）
  - 服务商：Galactic Energy → 建议 ty=`商发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-16` / `2026-01-16`，时刻：`04:10`
  - 火箭 rkKey：`未收录，需补 glossary`（Ceres-1S）
  - 载荷 pl：`Tianqi 37-40`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **AlSat 3A**（`long-march-2c-alsat-3a`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-15` / `2026-01-15`，时刻：`12:01`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`AlSat 3A`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 18**（`long-march-8a-satnet-leo-group-18`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-13` / `2026-01-13`，时刻：`23:25`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 18`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 50-01**（`long-march-6a-yaogan-50-01`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m1-?`（需人工定序号）
  - 日期 s/e：`2026-01-13` / `2026-01-13`，时刻：`22:16`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 50-01`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Shijian 29 A-B**（`long-march-7a-shijian-29-a-b`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-31` / `2025-12-31`，时刻：`06:40`
  - 火箭 rkKey：`cz7a`（长征七号甲）
  - 载荷 pl：`Shijian 29 A-B ×2`
  - 卫星数 satCount：`2`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Tianhui 7**（`long-march-4b-tianhui-7`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-30` / `2025-12-30`，时刻：`12:12`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Tianhui 7`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Fengyun-4C**（`long-march-3be-fengyun-4c`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-27` / `2025-12-27`，时刻：`00:07`
  - 火箭 rkKey：`cz3b`（长征三号乙）
  - 载荷 pl：`Fengyun-4C`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 17**（`long-march-8a-satnet-leo-group-17`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-26` / `2025-12-26`，时刻：`07:26`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 17`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`long-march-12a-demo-flight`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-23` / `2025-12-23`，时刻：`10:00`
  - 火箭 rkKey：`cz12a`（长征十二号甲）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-23**（`long-march-5-tjsw-23`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-20` / `2025-12-20`，时刻：`20:30`
  - 火箭 rkKey：`cz5`（长征五号）
  - 载荷 pl：`TJSW-23`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Ziyuan-3-04**（`long-march-4b-ziyuan-3-04`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-16` / `2025-12-16`，时刻：`11:17`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Ziyuan-3-04`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **DEAR-5**（`kuaizhou-11-dear-5`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-13` / `2025-12-13`，时刻：`09:08`
  - 火箭 rkKey：`kz11`（快舟十一号）
  - 载荷 pl：`DEAR-5`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 16**（`long-march-12-satnet-leo-group-16`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-12` / `2025-12-12`，时刻：`07:00`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 16`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **9 satellites**（`kinetica-1-9-satellites`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-10` / `2025-12-10`，时刻：`12:03`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`9 satellites ×9`
  - 卫星数 satCount：`9`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **TJSW-22**（`long-march-3be-tjsw-22`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-09` / `2025-12-09`，时刻：`23:08`
  - 火箭 rkKey：`cz3b`（长征三号乙）
  - 载荷 pl：`TJSW-22`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Yaogan 47**（`long-march-4b-yaogan-47`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-09` / `2025-12-09`，时刻：`11:41`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Yaogan 47`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **SatNet LEO Group 15**（`long-march-6a-satnet-leo-group-15`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2025-12-09` / `2025-12-09`，时刻：`06:11`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`SatNet LEO Group 15`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Unknown Payload**（`long-march-2d-unknown-payload`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-11` / `2026-11-11`，时刻：`19:40`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`

- **Unknown Payload**（`kuaizhou-11-unknown-payload`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-13` / `2026-11-13`，时刻：`03:50`
  - 火箭 rkKey：`kz11`（快舟十一号）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`

- **SatNet LEO Group TBD?**（`long-march-8a-satnet-leo-group-tbd`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-20` / `2026-11-20`，时刻：`19:00`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group TBD?`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBC → 建议 st=`plan`

- **SatNet LEO Group TBD?**（`long-march-12-satnet-leo-group-tbd`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-24` / `2026-11-24`，时刻：`15:00`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group TBD?`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBC → 建议 st=`plan`

- **Shenzhou 24**（`long-march-2fg-shenzhou-24`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-25` / `2026-11-25`，时刻：`—`
  - 火箭 rkKey：`cz2f`（长征二号F）
  - 载荷 pl：`Shenzhou 24`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`
## 2026-11-12 自动同步（1 条 · 已按 llId 去重）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-2d-cas-pathfinder-1` | CAS Pathfinder-1 | 2026-11-11 | 长征二号丁（cz2d） | 酒泉卫星发射中心 | 国发 | intl | 1 | Success |

### 逐条建议字段值

- **CAS Pathfinder-1**（`long-march-2d-cas-pathfinder-1`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-11` / `2026-11-11`，时刻：`19:41`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`CAS Pathfinder-1 ×1`
  - 卫星数 satCount：`1`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

> 注：旧版去重缺陷曾把同一 llId 追加两遍，2026-11-20 已清理为 1 条。该任务已于 11-19 人工核实闭环为 `m11-15`（官方一箭四星，非 LL 的 1 星），本条仅留历史记录。

## 2026-11-18 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-6c-unknown-payload` | Unknown Payload | 2026-11-21 | 长征六号丙（cz6c） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **Unknown Payload**（`long-march-6c-unknown-payload`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-21` / `2026-11-21`，时刻：`11:50`
  - 火箭 rkKey：`cz6c`（长征六号丙）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`

## 2026-11-19 人工核实闭环（例行更新）

> 本节为人工核实结论，仅作历史留痕；上方自动同步条目不删除、不改写。自动同步按 llId 追加，请勿手工改动其表格。

| 待审条目 | 核实结论 | 处理结果 |
|---|---|---|
| `long-march-2d-cas-pathfinder-1`（11-12 两条重复） | 官方口径为「探源计划探路者卫星」一箭**四**星（A/B/C/D），CZ-2D Y108，11-11 19:41 酒泉，长征第 677 飞；LL 记 1 星且重复两条均不正确 | 已闭环为 `m11-15`（satCount=4，src=xinhua）；两条重复视为同一任务，不重复入库 |
| Shijian 24（11-19 长二丁·太原） | 国家航天局、新华社、央视：11-19 06:51 太原，长二丁，实践二十四号，长征第 678 飞 | 已闭环为 `m11-16`；航警自媒体「长二丁遥106 / 中科卫星12-13」为推测，不采信 |
| `long-march-2fg-shenzhou-24`（11-25） | CMSE 11-17 官方：船箭组合体已转运至发射区，计划近日择机发射；截至 11-19 未发射 | 已由 `m11-2` 记录，保持 `st=plan`；按 CMSE 更正乘组口径（1 名巴基斯坦载荷专家，中国空间站首位外籍航天员） |
| `long-march-6c-unknown-payload`（11-21 11:50） | 长征六号丙、太原 9A、载荷 Unknown；截至 11-19 无官方通稿，无法核实 | **保持待审、不入库**；待官方发布后回填 |
| SatNet LEO Group TBD?（11-20 19:59 长八甲） | LL 标 Go，载荷组号未定；与 `m11-5` 星网低轨 30 组 11-20~23 20:00 窗口吻合但未与 30 组强绑定 | 不新建事件，仅在 `m11-5` note 记录窗口收敛 |
| 「11-16 长十二 / 低轨 24 组」转载视频 | 长征飞行次数硬约束：11-09 第 676 飞 → 11-11 第 677 飞 → 11-19 第 678 飞，中间无其他长征发射 | 判定旧闻误匹配，**不入库** |
| 快舟十一号遥十二 / 迪迩六·十一号（11-13 03:50） | 窗口未见官方发射通报、当日全球轨道级发射 0 次、LL2 11/10-11/20 窗口内无该任务 | `m10-7` 转待排期（`tbd:1`），不标 done/fail |
| 长征十二号甲遥二（11-14 前后） | 官方始终未定档；11 月载人任务与 12 月千帆组网冲刺优先占用发射区与测控资源 | `m10-6` 转待排期（`tbd:1`），不标 done/fail |

**国际侧补充**：`vulcan-vc6l-amazon-leo-lv-01`（Amazon Leo LV-01）经 LL2 Failure 与新华社、人民网、ULA 官方确认，北京 11-16 01:40 发射失利、40 颗 Leo 卫星全部损失，已闭环为 `kp-m9-1`（`st=fail`，`satCount=0` 按本站失利事件惯例记未入轨）。

**遗留**：11-12 自动同步中同一 llId 重复追加 2 条，说明待审清单的去重逻辑仍有边界问题，后续可单独修复；本轮不改动同步脚本。
## 2026-11-19 自动同步（1 条 · 已按 llId 去重）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-2d-shijian-24` | Shijian 24 | 2026-11-19 | 长征二号丁（cz2d） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Shijian 24**（`long-march-2d-shijian-24`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-19` / `2026-11-19`，时刻：`06:51`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`Shijian 24`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

> 注：旧版去重缺陷曾把同一 llId 追加两遍，2026-11-20 已清理为 1 条。该任务已于 11-19 人工核实闭环为 `m11-16`（实践二十四号，11-19 06:51 太原，长征第 678 飞），本条仅留历史记录。

## 2026-11-20 核实结论（例行更新，覆盖至 11-20 上午）

> 本轮无新增实发射，`data.js` 事件内容不变；`DATA_ASOF` 已由自动同步推进至 2026-11-20。

| 核查项 | 结论 |
|---|---|
| 11-19 晚 ~ 11-20 上午国内发射 | 国家航天局「最新消息」仍以 11-19 实践二十四号为最新发射通报，无新增；新华社/央视亦无新通稿 |
| 国际侧（LL2 11/18–11/22） | 仅 11-18 Shijian 24 为 Success（已闭环）；其余 USSF-317（11-20 14:43 北京）、SatNet LEO TBD（11-20 19:59）、长六丙 Unknown（11-21 11:50）、NROL-136（11-21 20:30）均为 Go 未发射 |
| 神舟二十四号 | CMSE 11-17 后无更新，仍为「近日择机实施发射」，保持 `st=plan`，不标 done |
| 星网低轨30组 | LL2 已给出 11-20 19:59 长八甲 Go 窗口，与 `m11-5`（11-20~23 20:00）吻合；今晚才发射，本轮不改事件状态 |

**同步脚本修复**：`scripts/merge-data.js` 的待审去重原实现只比对写盘前的旧文件，同一批次内 LL2 返回的重复 slug 会被重复追加。已改为「旧文件 + 本批次 seen 集合」双重去重，并清理了上述两处历史重复条目。
## 2026-11-20 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `kinetica-1-unknown-payload` | Unknown Payload | 2026-11-29 | 力箭一号（lz1） | Haiyang Oriental Spaceport | 商发 | intl | 0 | TBC |

### 逐条建议字段值

- **Unknown Payload**（`kinetica-1-unknown-payload`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-29` / `2026-11-29`，时刻：`09:00`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBC → 建议 st=`plan`
## 2026-11-21 自动同步（2 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-8a-satnet-leo-group-30` | SatNet LEO Group 30 | 2026-11-20 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |
| `long-march-6a-unknown-payload` | Unknown Payload | 2026-11-27 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **SatNet LEO Group 30**（`long-march-8a-satnet-leo-group-30`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-20` / `2026-11-20`，时刻：`19:59`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 30`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Unknown Payload**（`long-march-6a-unknown-payload`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-27` / `2026-11-27`，时刻：`21:00`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`

## 2026-11-24 核实结论（例行更新）

> 本轮闭环 1 条国内发射、更新 1 条载人任务；自动同步已补齐 2 条国际发射。

| 待审 / 关注项 | 核实结论 | 处理结果 |
|---|---|---|
| `long-march-8a-satnet-leo-group-30`（11-21 自动同步） | 新华社：11-20 19:59 海南商发，长征八号甲成功发射卫星互联网低轨30组 | 已闭环为 `m11-5`（done，src=xinhua，星数官方未公布记 0） |
| `kinetica-1-unknown-payload`（力箭一号 11-29 TBC，东方航天港） | 未来窗口，载荷未公布，无官方通稿 | **保持待审、不入库** |
| `long-march-6a-unknown-payload`（长六号改/甲 11-27 11:50 太原 Go） | 未来窗口，载荷未公布 | **保持待审、不入库** |
| `long-march-2d-unknown-payload`（11-26 09:35Z 太原） | 未来窗口，LL 载荷 Unknown | **保持待审、不入库** |
| 神舟二十四号（`long-march-2fg-shenzhou-24`） | CMSE/央视 11-24 新闻发布会：瞄准北京 11-25 08:18 发射；乘组汤洪波（指令长）、武毅、穆罕默德·齐尚·阿里 | 更新 `m11-2` 为官方定档时间 + 乘组名单，保持 `st=plan`（尚未发射） |
| USSF-317 / NROL-136 | LL2 状态 Success，北京时间 11-21 12:20 / 11-22 20:23 范登堡发射 | 自动同步已入库为 `il-m11-3` / `il-m11-4`，本轮不改 |

**数据修复**：自动同步把 `kp-m11-1`（Amazon Leo LE-04）的 `satCount` 写成 276，系 `parseSatCount` 把 LL2 任务描述中「planned to be composed of 3,276 satellites」（星座总规模）误抓为本次星数。已将 `satCount` 改回 0、加 `lock:["satCount"]` 保护，并修正 `scripts/glossary.js` 正则排除千分位与区间写法（3,276 / 35-40）；4 个回归用例通过。

## 2026-11-26 核实结论（例行更新）

> 本轮闭环神舟二十四号与 Amazon Leo LE-04 两条；自动同步已补齐 2 条国际发射。

| 核查项 | 官方结论 | 处理结果 |
|---|---|---|
| 神舟二十四号 | CMSE/新华社：11-25 08:18 酒泉长二F遥二十四发射成功；11:56 对接天和前向端口，14:35 中外首次「太空握手」；长征第 680 飞 | 已闭环 `m11-2` 为 done，记对接/会师/乘组与任务编号 |
| Amazon Leo LE-04（`ariane-64-block-2-amazon-leo-le-04`） | 新华社/Arianespace：北京 11-24 19:14 Ariane 64（VA271）自库鲁升空，36 颗 Leo 卫星入约 460km 轨道；Ariane 6 第 10 飞 | 自动同步已改 done，本人工回填 `t=19:14`、`satCount=36`、`pl=×36`，lock 继续保留 |
| Progress MS-36 / USSF-266 | LL2 Success，11-24 18:17 / 11-25 00:08（北京） | 自动同步已入库为 `il-m11-5` / `il-m11-6`，本轮不改 |
| `sx-m11-1` Starlink 11 月占位 | 原估 11-08~24 共 4 次，窗口内无 Falcon 9 Starlink 实绩；11 月唯一星链是 11-14 Starship F15（已记 `ss-m11-1`） | 转 `tbd:1, month:12`，清除 R13 过期计划 warning |
| `long-march-2d-unknown-payload`（11-26 17:35 太原） | 今日晚间窗口，载荷未公布，尚未发射 | **保持待审、不入库** |
| Electron StriX-14（11-27）、长六号改 Unknown（11-27 21:00 太原） | 未来窗口，无官方通稿 | **保持待审、不入库** |

**排期沿革补记**：LE-04 原定 11-23，因地面支持设备问题推迟一天；11-24 倒计时约 5 分钟又因未披露异常 Hold，推至窗口最后时刻 19:14 起飞。这是 Amazon Leo 自 7-02 Atlas V 送 29 星以来、四个半月内首次成功补网。
## 2026-11-27 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-2d-yaogan-49-group-01` | Yaogan 49 Group 01 | 2026-11-26 | 长征二号丁（cz2d） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 49 Group 01**（`long-march-2d-yaogan-49-group-01`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-26` / `2026-11-26`，时刻：`17:38`
  - 火箭 rkKey：`cz2d`（长征二号丁）
  - 载荷 pl：`Yaogan 49 Group 01`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-11-28 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-6a-yaogan-50-04` | Yaogan 50-04 | 2026-11-27 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 50-04**（`long-march-6a-yaogan-50-04`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-27` / `2026-11-27`，时刻：`21:05`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 50-04`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-11-29 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-6c-4-satellites` | 4 satellites | 2026-11-29 | 长征六号丙（cz6c） | 太原卫星发射中心·16号工位 | 国发 | intl | 4 | Success |

### 逐条建议字段值

- **4 satellites**（`long-march-6c-4-satellites`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m11-?`（需人工定序号）
  - 日期 s/e：`2026-11-29` / `2026-11-29`，时刻：`11:53`
  - 火箭 rkKey：`cz6c`（长征六号丙）
  - 载荷 pl：`4 satellites ×4`
  - 卫星数 satCount：`4`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-01 自动同步（6 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `kinetica-1-tiangang-group-01` | Tiangang Group 01 | 2026-12-01 | 力箭一号（lz1） | Haiyang Oriental Spaceport | 商发 | intl | 0 | Success |
| `nebula-1-demo-flight` | Demo Flight | 2026-12-31 | Nebula-1（未收录） | Haiyang Oriental Spaceport | 商发 | intl | 0 | TBD |
| `long-march-10a-demo-flight` | Demo Flight | 2026-12-31 | Long March 10A（未收录） | 文昌航天发射场 | 国发 | intl | 0 | TBD |
| `hyperbola-3-demo-flight` | Demo Flight | 2026-12-31 | Hyperbola-3（未收录） | 文昌航天发射场·2号工位 | 国外 | intl | 0 | TBD |
| `long-march-12a-flight-2` | Flight 2 | 2026-12-31 | 长征十二号甲（cz12a） | 酒泉卫星发射中心 | 国发 | intl | 0 | TBD |
| `gravity-2-demo-flight` | Demo Flight | 2026-12-31 | Gravity-2（未收录） | Haiyang Oriental Spaceport | 商发 | intl | 0 | TBD |

### 逐条建议字段值

- **Tiangang Group 01**（`kinetica-1-tiangang-group-01`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-01` / `2026-12-01`，时刻：`09:49`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`Tiangang Group 01`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

- **Demo Flight**（`nebula-1-demo-flight`）
  - 服务商：Deep Blue Aerospace → 建议 ty=`商发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-31` / `2026-12-31`，时刻：`—`
  - 火箭 rkKey：`未收录，需补 glossary`（Nebula-1）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`

- **Demo Flight**（`long-march-10a-demo-flight`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-31` / `2026-12-31`，时刻：`—`
  - 火箭 rkKey：`未收录，需补 glossary`（Long March 10A）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`

- **Demo Flight**（`hyperbola-3-demo-flight`）
  - 服务商：i-Space → 建议 ty=`国外`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-31` / `2026-12-31`，时刻：`—`
  - 火箭 rkKey：`未收录，需补 glossary`（Hyperbola-3）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`

- **Flight 2**（`long-march-12a-flight-2`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-31` / `2026-12-31`，时刻：`—`
  - 火箭 rkKey：`cz12a`（长征十二号甲）
  - 载荷 pl：`Flight 2`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`

- **Demo Flight**（`gravity-2-demo-flight`）
  - 服务商：Orienspace Technology → 建议 ty=`商发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-31` / `2026-12-31`，时刻：`—`
  - 火箭 rkKey：`未收录，需补 glossary`（Gravity-2）
  - 载荷 pl：`Demo Flight`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBD → 建议 st=`plan`

## 2026-12-01 核实结论（例行更新）

> 本轮闭环 11-26~12-01 的 4 条中国发射；LL2 区间检索共 7 条，3 条国际事件已由自动同步入库。

| 核查项 | 官方结论 | 处理结果 |
|---|---|---|
| Yaogan 49 Group 01（`long-march-2d-yaogan-49-group-01`） | 航天科技集团/央视：11-26 17:38 西昌长二丁发射遥感四十九号01组成功；长征第 681 飞，五院抓总，用于科学试验/国土资源普查/农产品估产/防灾减灾 | 入库 `m11-17`，`src=spacechina`，官方表述「01组」未披露组内含星数，satCount 按 1 颗主星计 |
| Yaogan 50-04（`long-march-6a-yaogan-50-04`） | 航天科技集团/央视：11-27 21:05 太原长六改发射遥感五十号04星成功；长征第 682 飞，五院抓总 | 入库 `m11-18`，LL2 记 Long March 6A 已按官方改「长六改」，rkKey=cz6a |
| 4 satellites（`long-march-6c-4-satellites`） | 新华社/央视：11-29 11:53 太原长六丙遥三一箭四星（天基云技术验证01/02星、中科卫星12/13星）成功；长征第 683 飞 | 入库 `m11-19`，satCount=4，按官方载荷名补全 |
| Tiangang Group 01（`kinetica-1-tiangang-group-01`） | 中科宇航/东方航天港：12-01 09:49 力箭一号遥十七自「东方航天港」号在南海海域新点位首次海上发射，3 颗天罡系统01组卫星入约 1100km SSO；东方航天港第 30 次海上发射 | 入库 `m12-9`，`src=cas-space`，satCount 由 LL2 的 0 人工回填 3，llId 保留 |
| 星网低轨31组 `m11-6` | 原估 11-24~27 16:00 窗口、长十二遥十二；窗口内官方无通稿、LL2 区间检索无实绩 | 转 `tbd:1, month:12`（待排期），清除 R13 过期计划 warning；32 组 `m11-11` 已为待排期不动 |
| 12-31 五条 TBD 占位（Nebula-1 / 长十甲 / 双曲线三号 / 长十二号甲 / 引力二号 Demo） | LL2 net=12-31 为年度占位，状态 TBD，无官方定档 | **保持待审、不入库**；库内 `m12-4`（双曲线三号）等已覆盖对应计划 |

**长征系列飞行号核对**：11-25 神二十四为第 680 飞 → 11-26 遥感49号01组第 681 飞 → 11-27 遥感50号04星第 682 飞 → 11-29 长六丙遥三第 683 飞，序列连续无断档。

**国际侧**：Electron StriX-14（11-27）、Cygnus CRS-2 NG-25（11-29）、USSF-380（11-30）均由自动同步入库为 `il-m11-7/8/9`，本轮不改。

## 2026-12-03 核实结论（例行更新）

> 用户口述日期为 12-01，但 12-01 更新已于上轮完成上线（提交 `0dee0a8`），本轮按系统日期 12-03 顺延核实 12-02 新发射。

| 核查项 | 官方结论 | 处理结果 |
|---|---|---|
| DEAR-6 & DEAR-11（`kuaizhou-11-dear-6-dear-11`） | 央视/中新网/武汉市政府：12-02 19:56 酒泉，快舟十一号遥十成功发射迪迩六号、迪迩十一号空间试验器组合体（海淀1号）入低倾角轨道；快舟十一号第 8 飞、快舟系列第 41 飞 | 闭环库内待排期 `m11-8` 为 done，`src=xinhua`，satCount=2，保留 llId；原 11 月航警窗口口径作废 |
| Soyuz 2.1b · 16×Rassvet-3 | LL2 net=2026-12-02T21:00Z（北京 12-03 05:00），状态仍为 TBD，无官方发射通稿 | **保持待审、不入库** |

**自动同步状态**：run #180 仅把 `DATA_ASOF` 从 12-01 推到 12-02，未新增事件；本轮补上 12-02 快舟人工闭环并把基准日推进到 **12-03**。
## 2026-12-04 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-4b-unknown-payload` | Unknown Payload | 2026-12-10 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **Unknown Payload**（`long-march-4b-unknown-payload`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`m-m12-?`（需人工定序号）
  - 日期 s/e：`2026-12-10` / `2026-12-10`，时刻：`07:25`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`
## 2026-12-07 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-4b-unknown-payload-2` | Unknown Payload | 2026-12-11 | 长征四号乙（cz4b） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **Unknown Payload**（`long-march-4b-unknown-payload-2`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-11` / `2026-12-11`，时刻：`11:10`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`
## 2026-12-11 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-4b-yaogan-56-22-to-27` | Yaogan 56-22 to 27 | 2026-12-10 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 56-22 to 27**（`long-march-4b-yaogan-56-22-to-27`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-10` / `2026-12-10`，时刻：`07:27`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Yaogan 56-22 to 27`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-12 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-4b-gaofen-7-02` | Gaofen 7-02 | 2026-12-11 | 长征四号乙（cz4b） | 太原卫星发射中心·9号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Gaofen 7-02**（`long-march-4b-gaofen-7-02`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-11` / `2026-12-11`，时刻：`11:11`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Gaofen 7-02`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

## 2026-12-14 核实结论（例行更新）

> 本轮闭环 2 条中国发射、处理 2 条过期计划。数据结构已于 12-07 拆分：事件写入 `data-2026.js`，`data.js` 仅保留共享目录。

| 核查项 | 官方结论 | 处理结果 |
|---|---|---|
| Yaogan 56-22 to 27（`long-march-4b-yaogan-56-22-to-27`） | 国家航天局/新华社/央视：12-10 07:27 酒泉长四乙一箭六星入轨；长征第 684 飞 | 入库 `m12-10`，satCount=6，保留 llId；早期占位 `long-march-4b-unknown-payload`（Go/07:25）作废 |
| Gaofen 7-02（`long-march-4b-gaofen-7-02`） | 央视/新华社/国家航天局：12-11 11:11 太原长四乙发射高分七号02星，与高分七号双星组网；长征第 685 飞 | 入库 `m12-11`，satCount=1；早期占位 `long-march-4b-unknown-payload-2`（Go/11:10）作废 |
| 风云四号M `m9-1c` | 原估 12-06 窗口；国家卫星气象中心 12-09 状态页列 FY-4M「在轨测试」/133°E，但无 12-06 发射通稿，12 月计划清单仍列为待发射 | 转 `tbd:1, month:12`，不强行闭环，清 R13 warning |
| Kuiper 12月批次 `kp-m12-1` | 原估 12-10；该日无通稿，LL2 12 月 Kuiper/Amazon Leo 检索 0 条 | 转 `tbd:1, month:12`；下一窗口 12-19 Falcon 9 / Amazon Leo LF-04（LL2 Go） |

**长征系列飞行号核对**：11-29 长六丙遥三第 683 飞 → 12-10 遥感五十六号22-27星第 684 飞 → 12-11 高分七号02星第 685 飞，序列连续。

**国际侧**：12-03~12-14 区间 LL2 共 11 条，其中 Soyuz/Rassvet-3、CHORUS、NROL-132、OneWeb 21、NROL-53、Angara-1.2 等已由自动同步入库；12-14 15:25 北京长十二星网组（LL2 Go）当时尚未发射，保持待审。

**未来一周关注**：12-15 力箭一号 Unknown、12-18 Ariane 62 / Metop-SG B1、12-19 Amazon Leo LF-04、12-20 长八甲星网组（LL2 TBC）、12-22 Starlink 15-19。
## 2026-12-15 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-12-satnet-leo-group-31` | SatNet LEO Group 31 | 2026-12-14 | 长征十二号（cz12） | 文昌航天发射场·2号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **SatNet LEO Group 31**（`long-march-12-satnet-leo-group-31`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-14` / `2026-12-14`，时刻：`15:25`
  - 火箭 rkKey：`cz12`（长征十二号）
  - 载荷 pl：`SatNet LEO Group 31`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

## 2026-12-15 核实结论（例行更新）

| 核查项 | 官方结论 | 处理结果 |
|---|---|---|
| SatNet LEO Group 31（`long-march-12-satnet-leo-group-31`） | 航天科技集团/新华社/央视：12-14 15:25 海南商发长征十二号成功发射卫星互联网低轨31组；中科院微小卫星创新院抓总（该院第104次发射/累计431星），长十二第11飞、长征第 **686** 飞；整流罩涂装中国航展三十周年标识 | 闭环库内待排期 `m11-6` 为 done，`src=spacechina`，llId 保留；星数官方未公布，satCount 记 0 |
| USSF-321（12-14 10:10 北京）、BlackSky Gen-3 6（12-14 20:34 北京） | LL2 Success | 自动同步已入库，本轮不改 |

**排期沿革**：星网31组原估 11-24~27（长十二遥十二）→ 11-26 转 12 月待排期 → LL2 先以 `SatNet LEO Group TBD?`（Go，07:25Z）占位 → 12-14 15:25 实射。这是 12-03 查询时提到的"LL2 12-10 TBC 窗口"最终落地，比原估晚 4 天。

**长征系列飞行号**：12-11 高分七号02星第 685 飞 → 12-14 星网31组第 686 飞，连续无断档。
## 2026-12-16 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `kinetica-1-2-satellites` | 2 satellites | 2026-12-16 | 力箭一号（lz1） | Haiyang Oriental Spaceport | 商发 | intl | 2 | Success |

### 逐条建议字段值

- **2 satellites**（`kinetica-1-2-satellites`）
  - 服务商：CAS Space → 建议 ty=`商发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-16` / `2026-12-16`，时刻：`11:21`
  - 火箭 rkKey：`lz1`（力箭一号）
  - 载荷 pl：`2 satellites ×2`
  - 卫星数 satCount：`2`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

## 2026-12-17 核实结论（例行更新）

| 核查项 | 官方/权威结论 | 处理结果 |
|---|---|---|
| Kinetica 1 / 2 satellites（`kinetica-1-2-satellites`） | 新华社/央视新闻/人民日报/光明网 + LL2 Success：12-16 11:21 北京，太原卫星发射中心在山东日照附近海域用力箭一号遥十六成功发射中国移动03星、泰景六号，送入约530km、倾角55°轨道；力箭一号第18飞、力箭系列第20次发射 | 库内 `m9-2` 原「中国移动03星择机」按实绩闭环为 done（12-16 / 11:21 / lz1 / satCount=2 / src=xinhua / llId 回填 / lock 保护）；原 10-13 谷神星一号海射型遥八排期作废 |
| Long March 6A / Unknown Payload（`long-march-6a-unknown-payload`） | LL2 Go，net=2026-12-18T17:10:00Z（北京 12-19 01:10），太原 LC-9A，net_precision=Hour；无官方载荷与定档通稿 | 中国任务不自动入库，仅列待审；待官方公布后处理 |
| Long March 8A / SatNet LEO Group TBD?（`long-march-8a-satnet-leo-group-tbd`） | LL2 TBC，net=2026-12-20T23:00:00Z（北京 12-21 07:00），精度小时；星网组号与载荷均未官宣 | 维持待审，不按 TBC 定档入库；关注 12-20/21 官方通稿 |
| 网传「12-17 15:00 双曲线一号 / 迪迩一号」 | 检索命中均为 2023-12-17 旧闻重发（新华社 2023 稿及地方转载），非 2026 新发射；LL2 12-15~12-20 区间亦无该任务 | 不入库，避免把旧闻当新发射 |
| USSF-491 / Metop-SG B1 / Amazon Leo LF-04 / Starlink Group 15-21 | LL2 均为 Go，分别北京 12-17 12:16、12-18 08:36、12-19 16:53、12-20 00:35 | 国际侧按定日计划入库（`2026-il-m12-4`、`2026-il-m12-5`、`kp-m12-1` 由待排期转定日、`sx-m11-2` 由 11 月待排期转定日）；待 Success 后自动闭环 |

**长征系列飞行号无变化**：12-14 星网低轨31组仍为第 686 飞；12-16 力箭一号为商业固体火箭，不计入长征系列；下一次长征发射待官宣。
## 2026-12-18 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-2c-unknown-payload` | Unknown Payload | 2026-12-24 | 长征二号丙（cz2c） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **Unknown Payload**（`long-march-2c-unknown-payload`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-24` / `2026-12-24`，时刻：`22:25`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`
## 2026-12-18 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `smart-dragon-3-unknown-payload` | Unknown Payload | 2026-12-27 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 0 | TBC |

### 逐条建议字段值

- **Unknown Payload**（`smart-dragon-3-unknown-payload`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-27` / `2026-12-27`，时刻：`08:00`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`Unknown Payload`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 TBC → 建议 st=`plan`
## 2026-12-19 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-6a-yaogan-50-05` | Yaogan 50-05 | 2026-12-19 | 长征六号改/甲（cz6a） | 太原卫星发射中心·9A工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 50-05**（`long-march-6a-yaogan-50-05`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-19` / `2026-12-19`，时刻：`01:12`
  - 火箭 rkKey：`cz6a`（长征六号改/甲）
  - 载荷 pl：`Yaogan 50-05`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`

## 2026-12-21 核实结论（例行更新）

| 核查项 | 官方/权威结论 | 处理结果 |
|---|---|---|
| Yaogan 50-05（`long-march-6a-yaogan-50-05`） | 央视新闻/央广网/人民日报客户端：12-19 01:12 北京，太原卫星发射中心长征六号改成功发射遥感五十号05星，顺利入轨；长征系列第 687 飞 | 入库 `m12-12`，`satCount=1`、`src=xinhua`、llId 保留；早期 Unknown Payload 占位作废 |
| USSF-491（`falcon-9-block-5-ussf-491`） | LL2 Success，net=12-17T06:19:16Z（北京 14:19），非原记录 12:16 | 自动同步已闭环，人工校正 `t=14:19` 并更新 note |
| Amazon Leo LF-04（`falcon-9-block-5-amazon-leo-lf-04`） | LL2 Success，net=12-19T11:18:00Z（北京 19:18），24 星，非原记录 16:53 | 自动同步已闭环，人工校正 `t=19:18` 并更新 note |
| Metop-SG B1（`ariane-62-metop-sg-b1`） | LL2 Go 改期至 12-22T00:36Z（北京 12-22 08:36），原 12-18 窗口未实施 | 自动同步已改期至 12-22，note 补记沿革 |
| Starlink Group 15-21（`falcon-9-block-5-starlink-group-15-21`） | LL2 Go 改期至 12-23T20:02Z（北京 12-24 04:02），原 12-20 00:35 未实施 | 自动同步只改日期未改时刻，人工校正 `t=04:02` 并补 note |
| SatNet LEO Group TBD?（`long-march-8a-satnet-leo-group-tbd`） | LL2 In Flight，net=12-21T00:46Z（北京 08:46），海南商发 LC-1；文昌 12-17 禁飞通告与 Sky Brokers / SatNet News 排期指向低轨32组一箭9星，官方通稿未出 | 新增 `m12-13` 为 plan/进行中，llId 保留；待官方确认后闭环，星数暂记 0 |
| HASTE / Blizzard（`haste-blizzard`） | LL2 Success，北京 12-17 04:39 自瓦洛普斯 LC-2 发射 | 自动同步新增 `2026-il-m12-6`，本轮不改 |
| 12-22 Kuaizhou 11 / Starship Flight 16 | LL2 Go，分别北京 12-22 02:35（酒泉 LA-95A）、12-22 05:00（星舰）；后者送 Starlink Group 31-3 | 中国任务只记待审；国际 Starship 待后续窗口确认，暂不新增事件 |

**长征系列飞行号**：12-14 星网31组第 686 飞 → 12-19 遥感五十号05星第 **687** 飞；12-21 长八甲星网组待官宣后顺延。
## 2026-12-21 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-8a-satnet-leo-group-32` | SatNet LEO Group 32 | 2026-12-21 | 长征八号甲/改进型（cz8a） | 文昌航天发射场·1号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **SatNet LEO Group 32**（`long-march-8a-satnet-leo-group-32`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-21` / `2026-12-21`，时刻：`08:46`
  - 火箭 rkKey：`cz8a`（长征八号甲/改进型）
  - 载荷 pl：`SatNet LEO Group 32`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-22 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `kuaizhou-1a-centispace-1-group-07-01-02` | CentiSpace-1 Group 07-01 & 02 | 2026-12-22 | Kuaizhou 1A（未收录） | 酒泉卫星发射中心 | 商发 | intl | 160 | Success |

### 逐条建议字段值

- **CentiSpace-1 Group 07-01 & 02**（`kuaizhou-1a-centispace-1-group-07-01-02`）
  - 服务商：ExPace → 建议 ty=`商发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-22` / `2026-12-22`，时刻：`02:37`
  - 火箭 rkKey：`未收录，需补 glossary`（Kuaizhou 1A）
  - 载荷 pl：`CentiSpace-1 Group 07-01 & 02 ×160`
  - 卫星数 satCount：`160`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-22 人工核实结论

| LL slug | 自动建议 | 官方核实 | 处理 |
|---|---|---|---|
| `long-march-8a-satnet-leo-group-32` | Success，北京 12-21 08:46，satCount=0，opKey=intl | 国家航天局/中国航天科技集团：12-21 08:46 海南商发长征八号甲成功发射卫星互联网低轨32组，长征系列第 688 飞；星数官方未披露 | 闭环 `m12-13` 为 done/src=xinhua，llId 由旧占位 `long-march-8a-satnet-leo-group-tbd` 换成新 slug；satCount 保持 0 |
| `kuaizhou-1a-centispace-1-group-07-01-02` | Success，北京 12-22 02:37，satCount=160，rkKey 未收录 | 新华社/央视/科技日报：实际为微厘空间低轨卫星系统07组01星、02星，酒泉快舟一号甲一箭双星；160 系正则把星座规划总数误抓为该批星数；快舟一号甲第 31 飞、快舟系列第 42 飞 | 新增 `m12-14`，satCount=2 并 lock；补 `ROCKETS.kz1a` 与 glossary 映射，运营方沿用 `weili` |
| `starship-starlink-group-31-3-starship-flight-16` | In Flight，net=12-21T21:13:56Z | 仅「飞行中」，未见 Success 通稿 | 不闭环、不新增，下一轮继续观察 |
| `ariane-62-metop-sg-b1` | Go，net 改至 12-23T00:36Z | 由 12-22 再顺延一天至北京 12-23 08:36 | `2026-il-m12-5` 日期与 note 同步修正，待 Success 闭环 |
| `electron-loxd-loaded-loxsat-1` | Go，net=12-23T01:45Z | 定日计划，搭载 LOXSAT 1 技术验证星 | 新增 `2026-il-m12-7`（北京 09:45），待 Success 闭环 |

**长征系列飞行号**：12-19 遥感五十号05星第 687 飞 → 12-21 星网低轨32组第 **688** 飞。12-22 快舟一号甲第 31 飞属快舟序列，不计入长征序列。

**来源**：国家航天局 https://www.cnsa.gov.cn/n6758823/n6758838/c10829720/content.html ；科技日报 https://www.stdaily.com/web/gdxw/2026-12/21/content_633470.html ；新华社/央视（12-22 微厘空间双星）https://www.stdaily.com/web/gdxw/2026-12/22/content_633831.html 、 https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=8390022864555421620&channelId=1119 。
## 2026-12-22 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `smart-dragon-3-geely-constellation-group-07` | Geely Constellation Group 07? | 2026-12-27 | 捷龙三号（jl3） | Haiyang Oriental Spaceport | 国发 | intl | 0 | Go |

### 逐条建议字段值

- **Geely Constellation Group 07?**（`smart-dragon-3-geely-constellation-group-07`）
  - 服务商：China Rocket Co. Ltd. → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-27` / `2026-12-27`，时刻：`08:50`
  - 火箭 rkKey：`jl3`（捷龙三号）
  - 载荷 pl：`Geely Constellation Group 07?`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Go → 建议 st=`plan`
## 2026-12-24 人工核实结论

| LL slug | 自动建议 | 官方/多源核实 | 处理 |
|---|---|---|---|
| `starship-starlink-group-31-3-starship-flight-16` | In Flight → Success，北京 12-22 05:13 | 星舰第 16 飞首次实现一二级双塔捕获回收，部署 24 颗 Starlink V3 | 自动同步新增 `2026-ss-m12-1`，本轮补 `satCount=24` 并 lock、`hl=1`、补 note 与大事记 |
| `electron-loxd-loaded-loxsat-1` | Success，net=12-23T05:16Z（北京 13:16）；自动同步只改状态，t 仍 09:45 | NASA/Rocket Lab：LOXSAT 载荷集成于 Photon 平台送入约 450km LEO，验证低温推进剂在轨储存管理 | 校正 `2026-il-m12-7` 的 `t=13:16` 并补 note、大事记 |
| `ariane-62-metop-sg-b1` | 12-23 Go → LL2 现为 2027-01-31 TBD | 2026 年内不再发射 | 移除 `2026-il-m12-5`（跨年度），R13 过期计划 warning 清零 |
| `falcon-9-block-5-starlink-group-15-21` | Go，net 改至 12-24T19:47Z（北京 12-25 03:47） | 由 12-20 → 12-24 → 12-25 两度推迟 | 校正 `sx-m11-2` 日期与时刻，同步 `sx-m12-1` note |
| `long-march-2c-unknown-payload` | Go，北京 12-24 22:25 | 中国任务，载荷未公布 | 只记待审，不自动入库 |
| `long-march-4b-unknown-payload` | Go，北京 12-26 19:40 | 中国任务，载荷未公布 | 只记待审，不自动入库 |
| `smart-dragon-3-geely-constellation-group-07` | Go，北京 12-27 08:50，海阳东方航天港 | 中国任务（吉利星座07组？）；与 12-21 观察项「12-27 捷龙三号 Unknown」为同批次 | 沿用自动待审，不自动入库 |
| `electron-blacksky-gen-3-7` | Go，北京 12-26 20:45 | 国际定日计划 | 新增 `2026-il-m12-8`，待 Success 闭环 |

**长征系列飞行号**：12-21 星网低轨32组第 688 飞；12-22~12-24 暂无新增长征发射官方通稿。

**来源**：LL2 2.2.0 API（2026-12-24 复核）；新浪财经/快科技/科技媒体（星舰 16 飞双塔捕获）；NASA/Rocket Lab 12-23 消息（LOXSAT 1）。
## 2026-12-25 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-2c-yaogan-51-01-to-03` | Yaogan 51-01 to 03 | 2026-12-24 | 长征二号丙（cz2c） | 西昌卫星发射中心·3号工位 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 51-01 to 03**（`long-march-2c-yaogan-51-01-to-03`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-24` / `2026-12-24`，时刻：`22:27`
  - 火箭 rkKey：`cz2c`（长征二号丙）
  - 载荷 pl：`Yaogan 51-01 to 03`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-25 人工核实结论

| LL slug | 自动建议 | 官方/多源核实 | 处理 |
|---|---|---|---|
| `long-march-2c-yaogan-51-01-to-03` | Success，北京 12-24 22:27，西昌，satCount=0 | 新华社/中国航天科技集团/中新网：遥感五十一号01-03星一箭三星成功，主要用于科学试验、电磁环境探测，五院抓总研制；长征系列第 689 飞 | 人工入库 `m12-15`，satCount=3 并 lock，src=xinhua，llId 保留，大事记 +1 |
| `falcon-9-block-5-starlink-group-15-21` | Go，net 改至 12-26T19:18Z（北京 12-27 03:18）；自动同步改日期未改时刻 | 三度推迟 | 校正 `sx-m11-2` 的 t=03:18，同步 `sx-m12-1` note |
| `electron-blacksky-gen-3-7` | Go，net 改至 12-27T12:15Z（北京 20:15）；自动同步改日期未改时刻 | 顺延 90 分钟 | 校正 `2026-il-m12-8` 的 t=20:15 并补 note |

**12 月底中国排期线索（维基 NOTAM / LL2，仅待审不入库）**：

| 任务 | 窗口 | 说明 |
|---|---|---|
| 长四乙（遥77）· 遥感五十六号×6 | 12-26 19:40 酒泉 | LL2 `long-march-4b-unknown-payload`；官方通稿未出 |
| 捷龙三号（遥13）· 吉利07A-L | 12-27~31 09:00 黄海海阳东方航天港号 | LL2 `smart-dragon-3-geely-constellation-group-07`（12-27 08:50），与 12-25 自动待审同批次 |
| 长十二（遥14）· 星网低轨33A-I | 12-29~31 05:00 海南商发 | 维基基本确定区，未见官方定档 |
| 朱雀二号E（遥8）· 千帆极轨18A-J / 力箭一号（遥19）8星 | 12 月待定 | 千帆年底 324 星目标待跟踪，无官方窗口 |
| 长八甲（遥14）· 星网低轨34A-I | 2027-01-20 海南商发 | 跨年度，2026 切片不入库 |

**长征系列飞行号**：12-21 星网低轨32组第 688 飞 → 12-24 遥感五十一号01-03星第 **689** 飞。

**来源**：新华社/中国航天科技集团/中新网（12-24 遥感五十一号01-03星）；LL2 2.2.0 API（2026-12-25 复核）；中文维基「中国运载火箭发射列表」12 月排期（仅作线索）。
## 2026-12-27 自动同步（1 条）

| LL slug | 建议名称 | 日期 | 火箭 | 发射场 | 建议 ty | 建议 opKey | 星数 | LL 状态 |
|---|---|---|---|---|---|---|---|---|
| `long-march-4b-yaogan-56-04-to-09` | Yaogan 56-04 to 09 | 2026-12-26 | 长征四号乙（cz4b） | 酒泉卫星发射中心 | 国发 | intl | 0 | Success |

### 逐条建议字段值

- **Yaogan 56-04 to 09**（`long-march-4b-yaogan-56-04-to-09`）
  - 服务商：China Aerospace Science and Technology Corporation → 建议 ty=`国发`
  - 建议 id：`2026-m-m12-?`（需人工定序号；新年份前缀，避免与存量月份 id 跨年撞车）
  - 日期 s/e：`2026-12-26` / `2026-12-26`，时刻：`19:40`
  - 火箭 rkKey：`cz4b`（长征四号乙）
  - 载荷 pl：`Yaogan 56-04 to 09`
  - 卫星数 satCount：`0`（API 正则抓取，务必核实）
  - 运营方 opKey：`intl`，分类 cat：`other`
  - LL 状态 Success → 建议 st=`done`
## 2026-12-29 人工核实结论

| LL slug | 自动建议 | 官方/多源核实 | 处理 |
|---|---|---|---|
| `long-march-4b-yaogan-56-04-to-09` | Success，北京 12-26 19:40，酒泉，satCount=0 | 新华社/航天科技集团/人民网：遥感五十六号04-09星一箭六星成功，五院抓总研制，用于科学试验、国土资源普查等；长征系列第 690 飞 | 人工入库 `m12-16`，satCount=6 并 lock，src=xinhua，llId 保留，大事记 +1 |
| `smart-dragon-3-geely-constellation-group-07` | Success，北京 12-27 08:51，海阳东方航天港 | 央广网/新华社/东方航天港：捷龙三号遥十四一箭十二星海上发射成功，时空道宇研制；吉利星座一期 72 星全部部署完成 | 人工入库 `m12-17`，satCount=12 并 lock、opKey=starcdo，llId 保留，大事记 +1 |
| `falcon-9-block-5-starlink-group-15-21` | Success，net=12-26T22:28:02Z（北京 12-27 06:28:02）；自动同步只改状态未改时刻 | 范登堡 SLC-4E，27 颗 v2 mini | 校正 `sx-m11-2` 的 `t=06:28` 并补五度推迟沿革 |
| `electron-the-fast-and-the-curious-blacksky-gen-3-7` | Success，net=12-27T13:56Z（北京 21:56）；自动同步只改状态未改时刻 | 玛西亚半岛 LC-1A，第 7 颗 BlackSky Gen-3 | 校正 `2026-il-m12-8` 的 `t=21:56`，llId 由旧占位 `electron-blacksky-gen-3-7` 更新为新 slug |
| `soyuz-21bfregat-kosmos-2626-eks-7tundra-7` | Success，北京 12-26 11:06，普列谢茨克 | LL2 注明载荷身份与时刻系据轨道推定，倾向 EKS 7 / Tundra 7 | 新增 `2026-il-m12-9`，按推测口径记录、星数 0 |
| `vega-c-iride-1` | Success，北京 12-28 17:44，库鲁 ELA-1 | VV31，IRIDE 星座首批 6 颗 Nimbus SAR 卫星入约 550km 轨道 | 新增 `2026-il-m12-10`，satCount=6 并 lock；补 `ROCKETS.vegac` 与 glossary 映射 |
| `falcon-9-block-5-ussf-494` | Go，北京 12-30 09:20，范登堡 | 美国太空军保密任务，Starshield / SDN Backbone | 新增 `2026-il-m12-11` 计划条目，待 Success 闭环 |

**长征系列飞行号**：12-24 遥感五十一号01-03星第 689 飞 → 12-26 遥感五十六号04-09星第 **690** 飞。12-27 捷龙三号遥十四属捷龙序列（第 13 飞），不计入长征序列。

**待跟踪（仅待审不入库）**：维基 NOTAM 线索「12-29~31 05:00 长十二遥14 星网低轨33A-I（海南商发）」未见 LL2 与官方定档；千帆年底 324 星目标、朱雀二号E遥8 千帆极轨18A-J、力箭一号遥19 8星仍待官方窗口。

**来源**：新华社 http://www.xinhuanet.com/20261226/32dd4e87127b46b9982b70253b3b0746/c.html ；人民网 http://finance.people.com.cn/n1/2026/1227/c1004-40858525.html ；央广网/东方航天港（12-27 吉利星座07组）；LL2 2.2.0 API（2026-12-29 复核）。
