/**
 * 游遍中国·青海篇 地图导航链接生成与坐标校验
 * 坐标系：高德/腾讯 GCJ-02；百度 BD-09（coord_type=bd09ll）。
 * 导出：QinghaiMapLinks（UMD：浏览器全局 + module.exports）。
 */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.QinghaiMapLinks = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 省界多边形数据源：阿里云 DataV 公开行政区划 GeoJSON（630000 青海省），公开下载后按经度均匀抽稀。
  // 共 241 点，坐标系 GCJ-02 近似；仅用于境内外粗复核，非测绘精确边界。
  // 矩形外接框（PROV_BBOX）仅作粗筛；最终是否在青海境内由下方省界多边形逐环复核。
  const PROV_BBOX = {"minLng":89.421507,"maxLng":103.0189,"minLat":31.624939,"maxLat":39.197621};

  function inBBox(lng, lat) {
    return (
      lng >= PROV_BBOX.minLng && lng <= PROV_BBOX.maxLng &&
      lat >= PROV_BBOX.minLat && lat <= PROV_BBOX.maxLat
    );
  }

  // 青海省界多边形（GCJ-02 近似，抽稀自公开 GeoJSON；顺时针外环，点在多边形内复核，非测绘精确边界）。
  const PROV_POLY = [[102.488496,37.078562],[102.568447,37.180017],[102.393103,37.324993],[102.173206,37.461304],[102.102139,37.582104],[102.018636,37.694867],[101.789036,37.69716],[101.464725,37.856788],[101.258495,37.832792],[101.077138,37.941856],[100.896874,38.029476],[100.862981,38.149278],[100.686271,38.249574],[100.475531,38.288847],[100.318227,38.328392],[100.12621,38.485258],[100.057877,38.416355],[100.184157,38.235255],[100.050087,38.28327],[99.715253,38.425146],[99.514079,38.568425],[99.362106,38.718204],[99.065402,38.9157],[98.902905,39.012535],[98.691892,39.020817],[98.550578,38.949374],[98.287085,39.035489],[98.177068,38.846045],[97.971931,38.863301],[97.701467,38.963262],[97.430457,39.123746],[97.0605,39.197621],[96.969206,39.079051],[96.993123,38.884192],[97.017586,38.688142],[96.846753,38.599414],[96.706806,38.505455],[96.623712,38.345187],[96.335755,38.246197],[96.155082,38.17442],[95.938465,38.237311],[95.776105,38.355965],[95.608415,38.339247],[95.441818,38.310933],[95.260051,38.302276],[95.122154,38.417014],[94.883944,38.41489],[94.583003,38.369235],[94.28138,38.760065],[93.884226,38.826235],[93.302572,38.894017],[93.165768,39.090518],[92.958991,39.165152],[92.715178,39.126793],[92.459064,39.042751],[92.198167,38.983469],[91.880553,38.899257],[91.64125,38.855147],[91.316393,38.760503],[91.088022,38.70996],[90.702075,38.667558],[90.532608,38.580997],[90.358905,38.481306],[90.110854,38.42456],[90.210075,38.286132],[90.579348,37.720535],[90.795009,37.630177],[90.942609,37.494916],[91.111392,37.391954],[91.235486,37.179198],[91.303683,37.012592],[91.037046,36.929526],[90.733645,36.827287],[90.723122,36.66126],[90.833002,36.558061],[91.032809,36.396571],[91.047842,36.244397],[91.081326,36.088375],[90.852409,36.017168],[90.568825,36.132413],[90.329248,36.157857],[90.058374,36.255556],[89.937288,36.130072],[89.730921,36.083464],[89.514167,36.025335],[89.421507,35.932497],[89.660264,35.84819],[89.781624,35.777904],[89.742401,35.621794],[89.720124,35.50177],[89.59931,35.391934],[89.45868,35.238508],[89.593024,35.104222],[89.62432,34.89237],[89.823307,34.882323],[89.808274,34.74891],[89.743357,34.644748],[89.811691,34.504249],[89.841074,34.356256],[89.805267,34.18983],[89.656164,34.096892],[89.731877,33.92173],[89.899841,33.80768],[90.004254,33.693712],[90.091858,33.469768],[90.407148,33.26049],[90.705628,33.135778],[90.927575,33.120275],[91.188062,33.106491],[91.426956,33.079075],[91.554193,33.061603],[91.780786,32.946103],[91.94096,32.836187],[92.118627,32.876793],[92.20951,32.792339],[92.336337,32.738719],[92.560881,32.731876],[92.756314,32.743201],[92.983455,32.721965],[93.117251,32.647442],[93.308448,32.580421],[93.477095,32.503966],[93.678679,32.56805],[93.898029,32.472656],[94.052736,32.470605],[94.196783,32.516187],[94.37691,32.562219],[94.535443,32.598224],[94.71721,32.604132],[94.842124,32.47589],[95.057237,32.39461],[95.207707,32.388215],[95.136641,32.323923],[95.207434,32.297688],[95.285744,32.172413],[95.424734,32.159591],[95.431431,31.999244],[95.405738,31.89944],[95.512884,31.749133],[95.736198,31.76408],[95.886805,31.792296],[96.108479,31.699428],[96.225192,31.624939],[96.183099,31.835836],[96.368556,31.92452],[96.526952,31.738558],[96.722796,31.687017],[96.802473,31.772426],[96.755186,31.943405],[96.840466,31.997737],[96.946656,32.022394],[97.16956,32.024218],[97.307867,32.073907],[97.299667,32.295001],[97.386587,32.428078],[97.34176,32.557412],[97.502207,32.531008],[97.684384,32.530457],[97.530087,32.639412],[97.38276,32.855353],[97.37579,32.956694],[97.516967,33.097484],[97.576554,33.223345],[97.702287,33.359725],[97.62548,33.4615],[97.472824,33.587382],[97.40982,33.767661],[97.4828,33.896976],[97.652814,33.998427],[97.699827,34.133816],[98.012658,34.145811],[98.228864,34.086284],[98.432225,33.963228],[98.492905,33.796026],[98.652395,33.65543],[98.680002,33.521541],[98.783458,33.344027],[98.810245,33.207153],[98.969872,33.099521],[99.147539,33.050396],[99.259469,32.907961],[99.452716,32.862422],[99.651293,32.772137],[99.79206,32.883075],[99.863673,32.980227],[99.956607,32.948064],[100.109263,32.862265],[100.109673,32.64012],[100.26438,32.742729],[100.470201,32.694508],[100.544821,32.570099],[100.666181,32.624372],[100.765811,32.663737],[100.914778,32.616576],[101.112261,32.636656],[101.223782,32.85551],[101.159411,33.057528],[101.120325,33.186655],[101.272572,33.268386],[101.396255,33.187202],[101.567089,33.154645],[101.706762,33.298557],[101.769219,33.45604],[101.650045,33.502207],[101.582532,33.67504],[101.349788,33.657142],[101.164195,33.722646],[101.087388,33.856611],[100.927078,33.976255],[100.806264,34.155406],[100.821844,34.317345],[101.051445,34.337266],[101.229112,34.298423],[101.492469,34.195553],[101.627632,34.165541],[101.736145,34.080089],[101.955086,34.109667],[102.060593,34.279497],[102.186463,34.352783],[102.172249,34.476274],[101.974356,34.548926],[101.927479,34.802977],[102.061823,34.942663],[102.224046,35.059079],[102.40349,35.178156],[102.317663,35.342833],[102.45064,35.448318],[102.512823,35.568726],[102.773583,35.53419],[102.764563,35.653329],[102.773993,35.857512],[102.944827,35.829999],[102.91845,36.065478],[103.0189,36.204798],[102.92378,36.297692],[102.8098,36.407934],[102.753083,36.52591],[102.609037,36.678133],[102.66794,36.824592],[102.50148,36.942604],[102.498883,37.058419]];

  function pointInPolygon(lng, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      const onEdge = (lng === xi && lat === yi) || (lng === xj && lat === yj);
      if (onEdge) return true;
      const intersect = ((yi > lat) !== (yj > lat)) &&
        (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  /** 校验坐标是否为有效数字、非 0,0 且落在青海范围（bbox 粗筛 + 多边形复核）；点位名称必须非空 */
  function validatePoint(p) {
    if (!p || typeof p !== 'object') return false;
    const lng = Number(p.lng);
    const lat = Number(p.lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return false;
    if (lng === 0 || lat === 0) return false;
    if (typeof p.name !== 'string' || !p.name.trim()) return false;
    if (!inBBox(lng, lat)) return false;
    return pointInPolygon(lng, lat, PROV_POLY);
  }

  function checkPoint(p) {
    if (!validatePoint(p)) {
      throw new Error('点位名称缺失，或坐标缺失、非数字、为 0,0 或超出青海范围，请核对点位');
    }
    return true;
  }

  /** GCJ-02 转 BD-09 */
  function gcj02ToBd09(lng, lat) {
    const x = lng;
    const y = lat;
    const z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * Math.PI * 3000 / 180);
    const theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * Math.PI * 3000 / 180);
    const bdLng = z * Math.cos(theta) + 0.0065;
    const bdLat = z * Math.sin(theta) + 0.006;
    return { lng: bdLng, lat: bdLat };
  }

  /** BD-09 转 GCJ-02 */
  function bd09ToGcj02(bdLng, bdLat) {
    const x = bdLng - 0.0065;
    const y = bdLat - 0.006;
    const z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * Math.PI * 3000 / 180);
    const theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * Math.PI * 3000 / 180);
    const gcjLng = z * Math.cos(theta);
    const gcjLat = z * Math.sin(theta);
    return { lng: gcjLng, lat: gcjLat };
  }

  const enc = encodeURIComponent;

  /** 单点定位链接（高德/百度/腾讯） */
  function pointLink(point, platform) {
    checkPoint(point);
    const name = enc(point.name);
    const city = enc(point.city || '青海');
    if (platform === 'amap') {
      return `https://uri.amap.com/marker?position=${point.lng},${point.lat}&name=${name}&city=${city}&src=youbian-qinghai&callnative=1`;
    }
    if (platform === 'baidu') {
      const bd = gcj02ToBd09(point.lng, point.lat);
      return `https://api.map.baidu.com/marker?location=${bd.lat},${bd.lng}&title=${name}&content=${name}&output=html&coord_type=bd09ll&region=${city}`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/marker?marker=coord:${point.lat},${point.lng};title=${name}&referer=youbian-qinghai`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 点到点路线链接 */
  function routeLink(from, to, platform) {
    checkPoint(from);
    checkPoint(to);
    const fromName = enc(from.name);
    const toName = enc(to.name);
    const city = enc(from.city || to.city || '青海');
    if (platform === 'amap') {
      return `https://uri.amap.com/navigation?from=${from.lng},${from.lat},${fromName}&to=${to.lng},${to.lat},${toName}&mode=car&policy=1&src=youbian-qinghai&callnative=1`;
    }
    if (platform === 'baidu') {
      const f = gcj02ToBd09(from.lng, from.lat);
      const t = gcj02ToBd09(to.lng, to.lat);
      return `https://api.map.baidu.com/direction?origin=${f.lat},${f.lng}&destination=${t.lat},${t.lng}&mode=driving&region=${city}&output=html&coord_type=bd09ll&src=youbian-qinghai`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=${fromName}&fromcoord=${from.lat},${from.lng}&to=${toName}&tocoord=${to.lat},${to.lng}&referer=youbian-qinghai&policy=1`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 多点串联路线（途经点） */
  function multiStopLink(points, platform) {
    if (!Array.isArray(points) || points.length < 2) {
      throw new Error('多点串联至少需要 2 个点位');
    }
    points.forEach(checkPoint);
    const from = points[0];
    const to = points[points.length - 1];
    const via = points.slice(1, -1);
    if (platform === 'amap') {
      const viaStr = via.map(p => `${p.lng},${p.lat},${enc(p.name)}`).join(';');
      return `https://uri.amap.com/navigation?from=${from.lng},${from.lat},${enc(from.name)}&to=${to.lng},${to.lat},${enc(to.name)}&via=${viaStr}&mode=car&policy=1&src=youbian-qinghai&callnative=1`;
    }
    if (platform === 'baidu') {
      const f = gcj02ToBd09(from.lng, from.lat);
      const t = gcj02ToBd09(to.lng, to.lat);
      const v = via.map(p => { const b = gcj02ToBd09(p.lng, p.lat); return `${b.lat},${b.lng}`; }).join('|');
      return `https://api.map.baidu.com/direction?origin=${f.lat},${f.lng}&destination=${t.lat},${t.lng}&waypoints=${v}&mode=driving&region=${enc('青海')}&output=html&coord_type=bd09ll&src=youbian-qinghai`;
    }
    if (platform === 'qq') {
      const v = via.map(p => `${p.lat},${p.lng}`).join(';');
      return `https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=${enc(from.name)}&fromcoord=${from.lat},${from.lng}&to=${enc(to.name)}&tocoord=${to.lat},${to.lng}&via=${v}&referer=youbian-qinghai`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /**
   * 关键词搜索链接（美食/购物/摄影点位无坐标时使用）
   * @param {string} keyword 搜索关键词
   * @param {string} platform amap / baidu / qq
   * @param {string} [city] 城市/地区名，默认「青海」
   */
  function searchLink(keyword, platform, city) {
    if (!keyword || typeof keyword !== 'string' || !keyword.trim()) throw new Error('keyword 不能为空');
    const kw = enc(keyword);
    const region = enc(city || '青海');
    if (platform === 'amap') {
      return `https://uri.amap.com/search?keyword=${kw}&city=${region}&src=youbian-qinghai&callnative=1`;
    }
    if (platform === 'baidu') {
      return `https://map.baidu.com/search/${kw}/?region=${region}&output=html`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/search?keyword=${kw}&region=${region}&referer=youbian-qinghai`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 按地名归属选择地图 region（本篇统一「青海」） */
  function regionOf(/* name */) {
    return '青海';
  }

  /** 一次性返回三平台单点链接 */
  function buildAll(point) {
    return {
      amap: pointLink(point, 'amap'),
      baidu: pointLink(point, 'baidu'),
      qq: pointLink(point, 'qq'),
      order: ['amap', 'baidu', 'qq']
    };
  }

  return {
    GCJ_BBOX: PROV_BBOX,
    checkPoint,
    validatePoint,
    gcj02ToBd09,
    bd09ToGcj02,
    pointLink,
    routeLink,
    multiStopLink,
    searchLink,
    regionOf,
    buildAll
  };
});
