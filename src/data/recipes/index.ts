import type { Recipe } from '../types';
import { youPoMian } from './you-po-mian';
import { xiShiHuangYouNiuPai } from './xi-shi-huang-you-niu-pai';
import { xiShiSuanXiangKaoJi } from './xi-shi-suan-xiang-kao-ji';
import { xiShiFanQieYiMian } from './xi-shi-fan-qie-yi-mian';
import { xiShiNaiYouMoGuYiMian } from './xi-shi-nai-you-mo-gu-yi-mian';
import { xiShiYingShiChaoDan } from './xi-shi-ying-shi-chao-dan';
import { xiShiNingMengSanWenYu } from './xi-shi-ning-meng-san-wen-yu';
import { xiShiXiangCaoYangPai } from './xi-shi-xiang-cao-yang-pai';
import { xiShiHuangYouTuDouNi } from './xi-shi-huang-you-tu-dou-ni';
import { xiShiKaiSaShaLa } from './xi-shi-kai-sa-sha-la';
import { xiShiFaShiYangCongTang } from './xi-shi-fa-shi-yang-cong-tang';
import { xiShiNingMengHuangYouXia } from './xi-shi-ning-meng-huang-you-xia';
import { xiShiJiaChangHanBao } from './xi-shi-jia-chang-han-bao';
import { xiShiNaiYouMoGuTang } from './xi-shi-nai-you-mo-gu-tang';
import { xiShiXiangCaoKaoShiShu } from './xi-shi-xiang-cao-kao-shi-shu';
import { xiShiXiangJianJiXiong } from './xi-shi-xiang-jian-ji-xiong';
import { xiShiZhiShiTongXinFen } from './xi-shi-zhi-shi-tong-xin-fen';
import { xiShiPeiGenDanHuangYiMian } from './xi-shi-pei-gen-dan-huang-yi-mian';
import { xiShiNaiYouJiXiongKuanMian } from './xi-shi-nai-you-ji-xiong-kuan-mian';
import { xiShiXiaWeiYiDunNiuRou } from './xi-shi-xia-wei-yi-dun-niu-rou';
import { xiShiHeiPiDunNiuRou } from './xi-shi-hei-pi-dun-niu-rou';
import { xiShiZhiShiQianCengMian } from './xi-shi-zhi-shi-qian-ceng-mian';
import { xiShiPaMaSenKaoJiJu } from './xi-shi-pa-ma-sen-kao-ji-ju';
import { xiShiXiaoFangZhanLaJiang } from './xi-shi-xiao-fang-zhan-la-jiang';
import { xiShiXinXinNaTiLaJiang } from './xi-shi-xin-xin-na-ti-la-jiang';
import { xiShiNiuRouNaiYouMoGu } from './xi-shi-niu-rou-nai-you-mo-gu';
import { xiShiXiXiLiFanQieYiMian } from './xi-shi-xi-xi-li-fan-qie-yi-mian';
import { xiShiXianFanQieTang } from './xi-shi-xian-fan-qie-tang';
import { xiShiKaoMoGuHuiFan } from './xi-shi-kao-mo-gu-hui-fan';
import { xiShiYiBuJiTangMian } from './xi-shi-yi-bu-ji-tang-mian';
import { xiShiKaoXiangYuTaKe } from './xi-shi-kao-xiang-yu-ta-ke';
import { xiShiAiErLanYangRouPai } from './xi-shi-ai-er-lan-yang-rou-pai';
import { xiShiFaShiTuSi } from './xi-shi-fa-shi-tu-si';
import { xiShiMeiShiJianBing } from './xi-shi-mei-shi-jian-bing';
import { xiShiFanQieJiangRouBing } from './xi-shi-fan-qie-jiang-rou-bing';
import { zhaYouTiao } from './zha-you-tiao';
import { niuNaiTuSi } from './niu-nai-tu-si';
import { jianNiuPai } from './jian-niu-pai';
import { liangBanQieZi } from './liang-ban-qie-zi';
import { niuRouXianBing } from './niu-rou-xian-bing';
import { qingRuLaoDanGao } from './qing-ru-lao-dan-gao';
import { shouGanRouSaoMian } from './shou-gan-rou-sao-mian';
import { qiFengDanGao } from './qi-feng-dan-gao';
import { jiangNiuRou } from './jiang-niu-rou';
import { riShiQingRuLao } from './ri-shi-qing-ru-lao';
import { guanTangBao } from './guan-tang-bao';
import { zhengManTou } from './zheng-man-tou';
import { chunBing } from './chun-bing';
import { maTuan } from './ma-tuan';
import { paiHuangGua } from './pai-huang-gua';
import { jiDanBing } from './ji-dan-bing';
import { shuiJianBao } from './shui-jian-bao';
import { jianTuDou } from './jian-tu-dou';
import { danGaoJuan } from './dan-gao-juan';
import { zhaJiPai } from './zha-ji-pai';
import { suanXiangMianBao } from './suan-xiang-mian-bao';
import { congYouBing } from './cong-you-bing';
import { zhiMaTangYuan } from './zhi-ma-tang-yuan';
import { qiaoKeLiQiFeng } from './qiao-ke-li-qi-feng';
import { kuDaiMian } from './ku-dai-mian';
import { huaJuan } from './hua-juan';
import { piTaBing } from './pi-ta-bing';
import { luoBoSiBing } from './luo-bo-si-bing';
import { kaoYu } from './kao-yu';
import { piSa } from './pi-sa';
import { guangShiYueBing } from './guang-shi-yue-bing';
import { zhengJiDanGeng } from './zheng-ji-dan-geng';
import { kaoJiChi } from './kao-ji-chi';
import { congYouSuBing } from './cong-you-su-bing';
import { zhaMaYe } from './zha-ma-ye';
import { boCaiMian } from './bo-cai-mian';
import { xiaoCanBao } from './xiao-can-bao';
import { jiDanGao } from './ji-dan-gao';
import { shuFuLei } from './shu-fu-lei';
import { zaoMo } from './zao-mo';
import { wuRenYueBing } from './wu-ren-yue-bing';
import { yinDuKaoBing } from './yin-du-kao-bing';
import { panSiBing } from './pan-si-bing';
import { yanSuJi } from './yan-su-ji';
import { qingJiaoNiuRou } from './qing-jiao-niu-rou';
import { zhaYuPai } from './zha-yu-pai';
import { jiuCaiHeZi } from './jiu-cai-he-zi';
import { bingPiYueBing } from './bing-pi-yue-bing';
import { jiaoTangBuDing } from './jiao-tang-bu-ding';
import { jianBingGuoZi } from './jian-bing-guo-zi';
import { jianBao } from './jian-bao';
import { liangFen } from './liang-fen';
import { xiaRenYiMian } from './xia-ren-yi-mian';
import { zhengMiDanGao } from './zheng-mi-dan-gao';
import { shaoNanGua } from './shao-nan-gua';
import { xiangJiaoDanGao } from './xiang-jiao-dan-gao';
import { suanLaTuDouSi } from './suan-la-tu-dou-si';
import { zaoCanJiDanBing } from './zao-can-ji-dan-bing';
import { hongDouSha } from './hong-dou-sha';
import { congYouDaBing } from './cong-you-da-bing';
import { kaoJi } from './kao-ji';
import { fanQieChaoDan } from './fan-qie-chao-dan';
import { yangRouShuiJiao } from './yang-rou-shui-jiao';
import { jiRouJianJiao } from './ji-rou-jian-jiao';
import { danHuangSu } from './dan-huang-su';
import { puShiDanTa } from './pu-shi-dan-ta';
import { xiangCaoBingQiLin } from './xiang-cao-bing-qi-lin';
import { qianCengRouBing } from './qian-ceng-rou-bing';
import { suanBaiCai } from './suan-bai-cai';
import { fanQieRouJiangYiMian } from './fan-qie-rou-jiang-yi-mian';
import { faGun } from './fa-gun';
import { keSong } from './ke-song';
import { tuDouBing } from './tu-dou-bing';
import { shaoNiuWei } from './shao-niu-wei';

import { tanJianBing } from './tan-jian-bing';
import { xiHongShiNiuJiao } from './xi-hong-shi-niu-jiao';
import { hongDouBing } from './hong-dou-bing';
import { lvDouGao } from './lv-dou-gao';
import { shaQiMa } from './sha-qi-ma';
import { saoZiMian } from './sao-zi-mian';
import { boBing } from './bo-bing';
import { xianLvDouSuBing } from './xian-lv-dou-su-bing';
import { yuMiBing } from './yu-mi-bing';
import { liuYeBao } from './liu-ye-bao';
import { moGuJiPian } from './mo-gu-ji-pian';
import { shouGanMian } from './shou-gan-mian';
import { cuiPiJi } from './cui-pi-ji';
import { jianShuiHongDouZong } from './jian-shui-hong-dou-zong';
import { jiaChangCongYouBing } from './jia-chang-cong-you-bing';
import { wuDanNaiTuSi } from './wu-dan-nai-tu-si';
import { tianTianQuan } from './tian-tian-quan';
import { shouZhuaBing } from './shou-zhua-bing';
import { jianSanWenYu } from './jian-san-wen-yu';
import { shaoJi } from './shao-ji';
import { jiDanGuanBing } from './ji-dan-guan-bing';
import { xiangSuNiuRouBing } from './xiang-su-niu-rou-bing';
import { hanBaoRouBing } from './han-bao-rou-bing';
import { xiangGuJiZong } from './xiang-gu-ji-zong';
import { hongShaoNiuRou } from './hong-shao-niu-rou';
import { shaoQieZi } from './shao-qie-zi';
import { jiangYouChaoFan } from './jiang-you-chao-fan';
import { gaLiYangRou } from './ga-li-yang-rou';
import { hongShaoYangTui } from './hong-shao-yang-tui';
import { jiangZhuangNai } from './jiang-zhuang-nai';
import { douShaBao } from './dou-sha-bao';
import { youPoLaZi } from './you-po-la-zi';
import { liangPi } from './liang-pi';
import { quanMaiMianBao } from './quan-mai-mian-bao';

import { menShaoNiuPaiGu } from './men-shao-niu-pai-gu';
import { hongMenYangRou } from './hong-men-yang-rou';
import { xiaoChaoQieZi } from './xiao-chao-qie-zi';
import { suanRongXiLanHua } from './suan-rong-xi-lan-hua';
import { suanNai } from './suan-nai';
import { shuiJingNiuRou } from './shui-jing-niu-rou';
import { zhaShuPian } from './zha-shu-pian';

import { niuNaiXiaoManTou } from './niu-nai-xiao-man-tou';
import { naiXiangYueBing } from './nai-xiang-yue-bing';
import { baiCaiJiaoZi } from './bai-cai-jiao-zi';
import { haiXianJianBing } from './hai-xian-jian-bing';
import { shuiPenYangRou } from './shui-pen-yang-rou';
import { huaShengTangYuan } from './hua-sheng-tang-yuan';
import { ziJuan } from './zi-juan';
import { tianFuLuo } from './tian-fu-luo';
import { congYouQuQi } from './cong-you-qu-qi';
import { tuDouMianBao } from './tu-dou-mian-bao';
import { fengLiSu } from './feng-li-su';
import { siChuanPaoCai } from './si-chuan-pao-cai';
import { boMianYu } from './bo-mian-yu';
import { songRuanBingGan } from './song-ruan-bing-gan';
import { boPiXianBing } from './bo-pi-xian-bing';
import { zengGao } from './zeng-gao';
import { xiaRenZhengJiao } from './xia-ren-zheng-jiao';
import { maLaXunJiTui } from './ma-la-xun-ji-tui';
import { zhiMaShaoBing } from './zhi-ma-shao-bing';
import { diYuJiChi } from './di-yu-ji-chi';
import { fengMiXiaoMianBao } from './feng-mi-xiao-mian-bao';
import { chaoLaTiao } from './chao-la-tiao';
import { wanZiTang } from './wan-zi-tang';
import { danMaiTuSi } from './dan-mai-tu-si';
import { suanHuangGua } from './suan-huang-gua';
import { tuoTuoMo } from './tuo-tuo-mo';
import { chaoLiangFen } from './chao-liang-fen';
import { douShaSuBing } from './dou-sha-su-bing';
import { jiuCaiDouFuBing } from './jiu-cai-dou-fu-bing';
import { tangZhongMianBao } from './tang-zhong-mian-bao';
import { fenZhengNiuRou } from './fen-zheng-niu-rou';
import { xiangCongBingGan } from './xiang-cong-bing-gan';
import { xiHuLuBing } from './xi-hu-lu-bing';
import { jiTangHunTun } from './ji-tang-hun-tun';
import { danHuangJiang } from './dan-huang-jiang';
import { tuDouNi } from './tu-dou-ni';
import { yinDuBaoBing } from './yin-du-bao-bing';
import { cuiPiHuangGua } from './cui-pi-huang-gua';
import { kaoNiuPaiGu } from './kao-niu-pai-gu';
import { beiGuo } from './bei-guo';

import { hongShaoDaiYu } from './hong-shao-dai-yu';
import { shouZhuaFan } from './shou-zhua-fan';
import { ruanBing } from './ruan-bing';
import { xiangLaTuDou } from './xiang-la-tu-dou';
import { yuTangHuoGuo } from './yu-tang-huo-guo';
import { qiaoKeLiBingQiLin } from './qiao-ke-li-bing-qi-lin';
import { maJiangLiangPi } from './ma-jiang-liang-pi';
import { kaiKouXiao } from './kai-kou-xiao';
import { baSiDiGua } from './ba-si-di-gua';
import { ziRanNiuRou } from './zi-ran-niu-rou';
import { liangMian } from './liang-mian';
import { zhaShuTiao } from './zha-shu-tiao';

import { xiaoLongBao } from './xiao-long-bao';
import { zhongNaiLaoDanGao } from './zhong-nai-lao-dan-gao';
import { xiangSuLaJiao } from './xiang-su-la-jiao';
import { yueYaBing } from './yue-ya-bing';
import { songBing } from './song-bing';
import { xiuQiuMianBao } from './xiu-qiu-mian-bao';
import { niuJinDong } from './niu-jin-dong';
import { hanBaoMianBao } from './han-bao-mian-bao';
import { yuMiKaoBing } from './yu-mi-kao-bing';
import { keLiBing } from './ke-li-bing';

import { suanXiangXiaLiangMian } from './suan-xiang-xia-liang-mian';
import { jiaMoNiuRou } from './jia-mo-niu-rou';
import { xiAnLaNiuRou } from './xi-an-la-niu-rou';
import { niuRouJianJiao } from './niu-rou-jian-jiao';
import { tangXinJiDan } from './tang-xin-ji-dan';
import { jiSiLiangMian } from './ji-si-liang-mian';
import { suWuXianShuiJiao } from './su-wu-xian-shui-jiao';
import { liangBanLianOu } from './liang-ban-lian-ou';
import { wanNengMianTuan } from './wan-neng-mian-tuan';
import { laoShaoBing } from './lao-shao-bing';
import { fanQieTuDouTang } from './fan-qie-tu-dou-tang';
import { daoXiaoMian } from './dao-xiao-mian';
import { suanRongXiaRen } from './suan-rong-xia-ren';
import { hongShaoNiuZiGu } from './hong-shao-niu-zi-gu';
import { maLaNiuRouGan } from './ma-la-niu-rou-gan';
import { zhaSanZi } from './zha-san-zi';
import { suanZhongMianBao } from './suan-zhong-mian-bao';
import { laoTang } from './lao-tang';
import { naBuLeSiPiSa } from './na-bu-le-si-pi-sa';
import { huaFuShuPian } from './hua-fu-shu-pian';
import { jiDanGuanBing2 } from './ji-dan-guan-bing-2';
import { yinDuNaiCha } from './yin-du-nai-cha';
import { zhaSuanCai } from './zha-suan-cai';
import { kaoYangTui } from './kao-yang-tui';
import { ziMiZong } from './zi-mi-zong';
import { quanMaiTuSi } from './quan-mai-tu-si';
import { chaoCuiShuTiao } from './chao-cui-shu-tiao';
import { yangCongQuan } from './yang-cong-quan';
import { huaShengTang } from './hua-sheng-tang';

import { jiDanGuanBingBan } from './ji-dan-guan-bing-ban';
import { ziShuBing } from './zi-shu-bing';
import { dongNingMengCha } from './dong-ning-meng-cha';
import { shuiYuSanWenYu } from './shui-yu-san-wen-yu';

import { jiangShuiYuYu } from './jiang-shui-yu-yu';
import { suanDouRouMo } from './suan-dou-rou-mo';
import { mianBingJiuCaiHe } from './mian-bing-jiu-cai-he';
import { changShouMian } from './chang-shou-mian';
import { tuDouShaLa } from './tu-dou-sha-la';
import { maHua } from './ma-hua';
import { jianYiYouPoLaZi } from './jian-yi-you-po-la-zi';
import { xiaRenChaoMian } from './xia-ren-chao-mian';
import { liangPiMianJin } from './liang-pi-mian-jin';
import { liangBanTuDouSi } from './liang-ban-tu-dou-si';
import { zhaShuJiao } from './zha-shu-jiao';
import { bingHuaJianJiao } from './bing-hua-jian-jiao';
import { qinZhenMiPi } from './qin-zhen-mi-pi';
import { youPoCheMian } from './you-po-che-mian';
import { shouGongYiMian } from './shou-gong-yi-mian';
import { rouWanHuLaTang } from './rou-wan-hu-la-tang';
import { wanDouLiangFen } from './wan-dou-liang-fen';
import { geDaTang } from './ge-da-tang';
import { xiaRouDaHunTun } from './xia-rou-da-hun-tun';
import { maJiangShaoBing } from './ma-jiang-shao-bing';
import { mangGuoMaoJinJuan } from './mang-guo-mao-jin-juan';
import { jiangHuangGua } from './jiang-huang-gua';
import { congBaoYangRou } from './cong-bao-yang-rou';
import { danJuan } from './dan-juan';
import { maiFan } from './mai-fan';
import { kaLiJiao } from './ka-li-jiao';
import { baoJianBing } from './bao-jian-bing';
import { xiHongShiJianBing } from './xi-hong-shi-jian-bing';
import { miDouJianJiaoZong } from './mi-dou-jian-jiao-zong';
import { shuiZhuJiXiong } from './shui-zhu-ji-xiong';
import { guanDanYouTiao } from './guan-dan-you-tiao';
import { tangCuQieZi } from './tang-cu-qie-zi';
import { suanCaiChaoFan } from './suan-cai-chao-fan';
import { niuRouPaoMo } from './niu-rou-pao-mo';
import { zhaJiHanBao } from './zha-ji-han-bao';
import { suanCaiDunNiuWei } from './suan-cai-dun-niu-wei';
import { congYouFoKaXia } from './cong-you-fo-ka-xia';
import { luZhiLiangFen } from './lu-zhi-liang-fen';
import { xingRenBingGan } from './xing-ren-bing-gan';
import { shouCanBing } from './shou-can-bing';
import { kongXinCongYouBing } from './kong-xin-cong-you-bing';
import { jiangShuiMian } from './jiang-shui-mian';
import { yanZhuHuaSheng } from './yan-zhu-hua-sheng';
import { taoSu } from './tao-su';
import { cuoMaShi } from './cuo-ma-shi';
import { xiShuTiao } from './xi-shu-tiao';
import { tuDouSiBing } from './tu-dou-si-bing';
import { laHaiXianMian } from './la-hai-xian-mian';
import { youMenJi } from './you-men-ji';
import { yangPai } from './yang-pai';
import { fengMiLiangZong } from './feng-mi-liang-zong';
import { zaoMoHu } from './zao-mo-hu';
import { jieCaiChaoHuangDou } from './jie-cai-chao-huang-dou';
import { fenSeNaiCha } from './fen-se-nai-cha';
import { niuGuTang } from './niu-gu-tang';
import { jianYiZengGao } from './jian-yi-zeng-gao';
import { niuRouMianManDun } from './niu-rou-mian-man-dun';
import { liangBanNiuRou } from './liang-ban-niu-rou';
import { zhaYuLiu } from './zha-yu-liu';
import { huaYuanMianBao } from './hua-yuan-mian-bao';
import { shuanNiuDu } from './shuan-niu-du';
import { youCha } from './you-cha';
import { jianJiaoChaoJiDan } from './jian-jiao-chao-ji-dan';
import { moYuJiaoZi } from './mo-yu-jiao-zi';
import { yangRouDunDou } from './yang-rou-dun-dou';
import { liangPiCu } from './liang-pi-cu';

import { tuDouLaoBing } from './tu-dou-lao-bing';
import { chaoBing } from './chao-bing';
import { liangBanLuoBo } from './liang-ban-luo-bo';
import { baoMiHua } from './bao-mi-hua';
import { hongShuShuTiao } from './hong-shu-shu-tiao';
import { qiShanYouPoLaZi } from './qi-shan-you-po-la-zi';
import { qingZhengYu } from './qing-zheng-yu';
import { qiaoKeLiQuQi } from './qiao-ke-li-qu-qi';
import { ziZhiSuanNai } from './zi-zhi-suan-nai';
import { xiangGuDunChunJi } from './xiang-gu-dun-chun-ji';

/**
 * 内置菜谱登记在这里。
 * 新菜：新增一个文件，再把导出来的对象放进这个数组。
 */
export const builtinRecipes: readonly Recipe[] = [
  youPoMian,
  zhaYouTiao,
  niuNaiTuSi,
  jianNiuPai,
  liangBanQieZi,
  niuRouXianBing,
  qingRuLaoDanGao,
  shouGanRouSaoMian,
  qiFengDanGao,
  jiangNiuRou,
  riShiQingRuLao,
  guanTangBao,
  zhengManTou,
  chunBing,
  maTuan,
  paiHuangGua,
  jiDanBing,
  shuiJianBao,
  jianTuDou,
  danGaoJuan,
  zhaJiPai,
  suanXiangMianBao,
  congYouBing,
  zhiMaTangYuan,
  qiaoKeLiQiFeng,
  kuDaiMian,
  huaJuan,
  piTaBing,
  luoBoSiBing,
  kaoYu,
  piSa,
  guangShiYueBing,
  zhengJiDanGeng,
  kaoJiChi,
  congYouSuBing,
  zhaMaYe,
  boCaiMian,
  xiaoCanBao,
  jiDanGao,
  shuFuLei,
  zaoMo,
  wuRenYueBing,
  yinDuKaoBing,
  panSiBing,
  yanSuJi,
  qingJiaoNiuRou,
  zhaYuPai,
  jiuCaiHeZi,
  bingPiYueBing,
  jiaoTangBuDing,
  jianBingGuoZi,
  jianBao,
  liangFen,
  xiaRenYiMian,
  zhengMiDanGao,
  shaoNanGua,
  xiangJiaoDanGao,
  suanLaTuDouSi,
  zaoCanJiDanBing,
  hongDouSha,
  congYouDaBing,
  kaoJi,
  fanQieChaoDan,
  yangRouShuiJiao,
  jiRouJianJiao,
  danHuangSu,
  puShiDanTa,
  xiangCaoBingQiLin,
  qianCengRouBing,
  suanBaiCai,
  fanQieRouJiangYiMian,
  faGun,
  keSong,
  tuDouBing,
  shaoNiuWei,  tanJianBing,
  xiHongShiNiuJiao,
  hongDouBing,
  lvDouGao,
  shaQiMa,
  saoZiMian,
  boBing,
  xianLvDouSuBing,
  yuMiBing,
  liuYeBao,
  moGuJiPian,
  shouGanMian,
  cuiPiJi,
  jianShuiHongDouZong,
  jiaChangCongYouBing,
  wuDanNaiTuSi,
  tianTianQuan,
  shouZhuaBing,
  jianSanWenYu,
  shaoJi,
  jiDanGuanBing,
  xiangSuNiuRouBing,
  hanBaoRouBing,
  xiangGuJiZong,
  hongShaoNiuRou,
  shaoQieZi,
  jiangYouChaoFan,
  gaLiYangRou,
  hongShaoYangTui,
  jiangZhuangNai,
  douShaBao,
  youPoLaZi,
  liangPi,
  quanMaiMianBao,
  menShaoNiuPaiGu,
  hongMenYangRou,
  xiaoChaoQieZi,
  suanRongXiLanHua,
  suanNai,
  shuiJingNiuRou,
  zhaShuPian,

  niuNaiXiaoManTou,
  naiXiangYueBing,
  baiCaiJiaoZi,
  haiXianJianBing,
  shuiPenYangRou,
  huaShengTangYuan,
  ziJuan,
  tianFuLuo,
  congYouQuQi,
  tuDouMianBao,
  fengLiSu,
  siChuanPaoCai,
  boMianYu,
  songRuanBingGan,
  boPiXianBing,
  zengGao,
  xiaRenZhengJiao,
  maLaXunJiTui,
  zhiMaShaoBing,
  diYuJiChi,
  fengMiXiaoMianBao,
  chaoLaTiao,
  wanZiTang,
  danMaiTuSi,
  suanHuangGua,
  tuoTuoMo,
  chaoLiangFen,
  douShaSuBing,
  jiuCaiDouFuBing,
  tangZhongMianBao,
  fenZhengNiuRou,
  xiangCongBingGan,
  xiHuLuBing,
  jiTangHunTun,
  danHuangJiang,
  tuDouNi,
  yinDuBaoBing,
  cuiPiHuangGua,
  kaoNiuPaiGu,
  beiGuo,

  hongShaoDaiYu,
  shouZhuaFan,
  ruanBing,
  xiangLaTuDou,
  yuTangHuoGuo,
  qiaoKeLiBingQiLin,
  maJiangLiangPi,
  kaiKouXiao,
  baSiDiGua,
  ziRanNiuRou,
  liangMian,
  zhaShuTiao,

  xiaoLongBao,
  zhongNaiLaoDanGao,
  xiangSuLaJiao,
  yueYaBing,
  songBing,
  xiuQiuMianBao,
  niuJinDong,
  hanBaoMianBao,
  yuMiKaoBing,
  keLiBing,

  suanXiangXiaLiangMian,
  jiaMoNiuRou,
  xiAnLaNiuRou,
  niuRouJianJiao,
  tangXinJiDan,
  jiSiLiangMian,
  suWuXianShuiJiao,
  liangBanLianOu,
  wanNengMianTuan,
  laoShaoBing,
  fanQieTuDouTang,
  daoXiaoMian,
  suanRongXiaRen,
  hongShaoNiuZiGu,
  maLaNiuRouGan,
  zhaSanZi,
  suanZhongMianBao,
  laoTang,
  naBuLeSiPiSa,
  huaFuShuPian,
  jiDanGuanBing2,
  yinDuNaiCha,
  zhaSuanCai,
  kaoYangTui,
  ziMiZong,
  quanMaiTuSi,
  chaoCuiShuTiao,
  yangCongQuan,
  huaShengTang,

  jiDanGuanBingBan,
  ziShuBing,
  dongNingMengCha,
  shuiYuSanWenYu,

  jiangShuiYuYu,
  suanDouRouMo,
  mianBingJiuCaiHe,
  changShouMian,
  tuDouShaLa,
  maHua,
  jianYiYouPoLaZi,
  xiaRenChaoMian,
  liangPiMianJin,
  liangBanTuDouSi,
  zhaShuJiao,
  bingHuaJianJiao,
  qinZhenMiPi,
  youPoCheMian,
  shouGongYiMian,
  rouWanHuLaTang,
  wanDouLiangFen,
  geDaTang,
  xiaRouDaHunTun,
  maJiangShaoBing,
  mangGuoMaoJinJuan,
  jiangHuangGua,
  congBaoYangRou,
  danJuan,
  maiFan,
  kaLiJiao,
  baoJianBing,
  xiHongShiJianBing,
  miDouJianJiaoZong,
  shuiZhuJiXiong,
  guanDanYouTiao,
  tangCuQieZi,
  suanCaiChaoFan,
  niuRouPaoMo,
  zhaJiHanBao,
  suanCaiDunNiuWei,
  congYouFoKaXia,
  luZhiLiangFen,
  xingRenBingGan,
  shouCanBing,
  kongXinCongYouBing,
  jiangShuiMian,
  yanZhuHuaSheng,
  taoSu,
  cuoMaShi,
  xiShuTiao,
  tuDouSiBing,
  laHaiXianMian,
  youMenJi,
  yangPai,
  fengMiLiangZong,
  zaoMoHu,
  jieCaiChaoHuangDou,
  fenSeNaiCha,
  niuGuTang,
  jianYiZengGao,
  niuRouMianManDun,
  liangBanNiuRou,
  zhaYuLiu,
  huaYuanMianBao,
  shuanNiuDu,
  youCha,
  jianJiaoChaoJiDan,
  moYuJiaoZi,
  yangRouDunDou,
  liangPiCu,

  tuDouLaoBing,
  chaoBing,
  liangBanLuoBo,
  baoMiHua,
  hongShuShuTiao,
  qiShanYouPoLaZi,
  qingZhengYu,
  qiaoKeLiQuQi,
  ziZhiSuanNai,
  xiangGuDunChunJi,

  xiShiHuangYouNiuPai,
  xiShiSuanXiangKaoJi,
  xiShiFanQieYiMian,
  xiShiNaiYouMoGuYiMian,
  xiShiYingShiChaoDan,
  xiShiNingMengSanWenYu,
  xiShiXiangCaoYangPai,
  xiShiHuangYouTuDouNi,
  xiShiKaiSaShaLa,
  xiShiFaShiYangCongTang,
  xiShiNingMengHuangYouXia,
  xiShiJiaChangHanBao,
  xiShiNaiYouMoGuTang,
  xiShiXiangCaoKaoShiShu,
  xiShiXiangJianJiXiong,
  xiShiZhiShiTongXinFen,
  xiShiPeiGenDanHuangYiMian,
  xiShiNaiYouJiXiongKuanMian,
  xiShiXiaWeiYiDunNiuRou,
  xiShiHeiPiDunNiuRou,
  xiShiZhiShiQianCengMian,
  xiShiPaMaSenKaoJiJu,
  xiShiXiaoFangZhanLaJiang,
  xiShiXinXinNaTiLaJiang,
  xiShiNiuRouNaiYouMoGu,
  xiShiXiXiLiFanQieYiMian,
  xiShiXianFanQieTang,
  xiShiKaoMoGuHuiFan,
  xiShiYiBuJiTangMian,
  xiShiKaoXiangYuTaKe,
  xiShiAiErLanYangRouPai,
  xiShiFaShiTuSi,
  xiShiMeiShiJianBing,
  xiShiFanQieJiangRouBing,
];

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertBuiltin(recipes: readonly Recipe[]) {
  const seen = new Set<string>();
  for (const recipe of recipes) {
    if (seen.has(recipe.id)) {
      throw new Error(`重复的菜谱 id：${recipe.id}`);
    }
    seen.add(recipe.id);
    if (!idPattern.test(recipe.id)) {
      throw new Error(`菜谱 id 请用小写英文和短横线：${recipe.id}`);
    }
    if (!recipe.name.trim()) {
      throw new Error(`菜谱 ${recipe.id} 缺少菜名`);
    }
    if (recipe.servings <= 0) {
      throw new Error(`${recipe.name} 的份量必须大于 0`);
    }
    if (recipe.totalMinutes <= 0 || recipe.activeMinutes < 0) {
      throw new Error(`${recipe.name} 的时间不对`);
    }
    if (recipe.activeMinutes > recipe.totalMinutes) {
      throw new Error(`${recipe.name} 的动手时间比总用时还长`);
    }
    if (recipe.ingredientGroups.length === 0) {
      throw new Error(`${recipe.name} 至少需要一组食材`);
    }
    if (recipe.steps.length === 0) {
      throw new Error(`${recipe.name} 至少需要一步做法`);
    }
  }
}

assertBuiltin(builtinRecipes);

export type { Recipe } from '../types';

