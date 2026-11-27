# 放轻松·乐自在｜中医经典智慧知识库 V1.0.2

读经典 · 悟生命 · 养身心

以经典为根，以科学为证，以身体为本，以AI为工具。

资源盘点与版权核查阶段。尚未发布古籍全文。

- 上游：https://github.com/xiaopangxia/TCM-Ancient-Books （master）
- data/catalog.json：首批12项已核实文件路径、开头与文件版本，非全量。
- tools/inventory.py：Python 3 标准库脚本，通过 GitHub API 获取完整文件树，仅保存文件元数据，不下载正文。运行 `python tools/inventory.py`，输出 data/inventory.json（默认不提交）。
- RIGHTS.md：内容准入规则。

当前仓库为公开仓库，仅保存书目元数据和原创工程文件。目录索引不等于内容授权。任何正文导入须逐项核实底本、数字化来源及权利状态。

本项目用于经典学习，不提供诊断、处方或治疗建议。古籍观点与现代医学证据须区分。

V1.0.2：新增 index.html、styles.css、app.js、.nojekyll；提供移动端书架、书名/编号/分类检索、九大研习主题（仅食养已关联书目）、每日轮换书目、来源记录及3D图谱入口。静态站点部署：Settings → Pages → Deploy from a branch → main / (root)。尚未确认线上部署或手机实测。下一阶段：V1.0.3 全量书目盘点与检索扩展；正文检索仅限通过准入审核的文本。
