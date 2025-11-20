export interface RWAType {
  symbol: string;
  ticker: string;
  assetName: string;
  iconSrc: string;
  tags: Tag[];
  createdAt: number;
  primaryMarket: PrimaryMarket;
  underlyingMarket: UnderlyingMarket;
  timestamp: number;
}

export interface Tag {
  categoryLayer: string;
  categorySlug: string;
  categoryLabel: string;
  tagSlug: string;
  tagLabel: string;
}

export interface PrimaryMarket {
  symbol: string;
  price: string;
  priceChange24h: string;
  priceChangePct24h: string;
  priceHistory24h: PriceHistory24h[];
  totalHolders: number;
  sharesMultiplier: string;
}

export interface PriceHistory24h {
  timestamp: number;
  price: string;
}

export interface UnderlyingMarket {
  ticker: string;
  name: string;
  priceHigh52w: string;
  priceLow52w: string;
  volume: string;
  averageVolume: string;
  sharesOutstanding: string;
  marketCap: string;
}

export const rwaData: RWAType[] = [
  {
    symbol: 'NVDAon',
    ticker: 'NVDA',
    assetName: 'NVIDIA',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/nvdaon_160x160.png',
    tags: [
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'technology',
        tagLabel: 'Technology',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'us',
        tagLabel: 'US',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'growth',
        tagLabel: 'Growth',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'large-cap',
        tagLabel: 'Large Cap',
      },
    ],
    createdAt: 1752788098653,
    primaryMarket: {
      symbol: 'NVDAon',
      price: '184.353948084855837116',
      priceChange24h: '2.400761818422388987',
      priceChangePct24h: '1.319439284183219197',
      priceHistory24h: [
        {
          timestamp: 1763476200000,
          price: '181.953186266433448129',
        },
        {
          timestamp: 1763477100000,
          price: '180.430459126112960626',
        },
        {
          timestamp: 1763478000000,
          price: '180.981147875641821429',
        },
        {
          timestamp: 1763478900000,
          price: '181.839181763809738825',
        },
        {
          timestamp: 1763479800000,
          price: '181.192156209445353562',
        },
        {
          timestamp: 1763480700000,
          price: '181.093819325616430694',
        },
        {
          timestamp: 1763481600000,
          price: '181.960936572532866963',
        },
        {
          timestamp: 1763482500000,
          price: '182.882936987067652271',
        },
        {
          timestamp: 1763483400000,
          price: '183.303906613321672471',
        },
        {
          timestamp: 1763484300000,
          price: '183.160566952101788704',
        },
        {
          timestamp: 1763485200000,
          price: '182.329201117192348993',
        },
        {
          timestamp: 1763486100000,
          price: '181.580504547317045714',
        },
        {
          timestamp: 1763487000000,
          price: '183.977266207752637883',
        },
        {
          timestamp: 1763487900000,
          price: '184.270610793437905615',
        },
        {
          timestamp: 1763488800000,
          price: '183.792258900863285065',
        },
        {
          timestamp: 1763489700000,
          price: '183.632252581391412357',
        },
        {
          timestamp: 1763490600000,
          price: '183.81059262495627158',
        },
        {
          timestamp: 1763491500000,
          price: '183.477246459403035671',
        },
        {
          timestamp: 1763492400000,
          price: '184.227276081927438989',
        },
        {
          timestamp: 1763493300000,
          price: '183.420577221243581854',
        },
        {
          timestamp: 1763494200000,
          price: '183.807259493313773131',
        },
        {
          timestamp: 1763495100000,
          price: '184.040601709197088597',
        },
        {
          timestamp: 1763496000000,
          price: '183.292239152513682853',
        },
        {
          timestamp: 1763496900000,
          price: '182.906314910381989573',
        },
        {
          timestamp: 1763497800000,
          price: '182.34220163064943865',
        },
        {
          timestamp: 1763498700000,
          price: '181.295493290757772453',
        },
        {
          timestamp: 1763499600000,
          price: '181.242158184280313784',
        },
        {
          timestamp: 1763500500000,
          price: '181.036317054556226439',
        },
        {
          timestamp: 1763501400000,
          price: '180.937146137787056434',
        },
        {
          timestamp: 1763502300000,
          price: '181.16215502454437743',
        },
        {
          timestamp: 1763503200000,
          price: '180.817141398183151903',
        },
        {
          timestamp: 1763504100000,
          price: '180.902144755402584279',
        },
        {
          timestamp: 1763505000000,
          price: '180.882143965468600191',
        },
        {
          timestamp: 1763505900000,
          price: '180.853613838667268588',
        },
        {
          timestamp: 1763506800000,
          price: '181.069651371099701021',
        },
        {
          timestamp: 1763507700000,
          price: '181.414307983360604931',
        },
        {
          timestamp: 1763508600000,
          price: '181.193823275286351136',
        },
        {
          timestamp: 1763509500000,
          price: '181.147154432093889363',
        },
        {
          timestamp: 1763510400000,
          price: '180.839999300959205619',
        },
        {
          timestamp: 1763511300000,
          price: '180.787140213282175771',
        },
        {
          timestamp: 1763512200000,
          price: '180.883811031309597765',
        },
        {
          timestamp: 1763513100000,
          price: '180.709915163268069807',
        },
        {
          timestamp: 1763514000000,
          price: '180.862143175534616103',
        },
        {
          timestamp: 1763514900000,
          price: '181.432165688653162624',
        },
        {
          timestamp: 1763515800000,
          price: '181.25715877673080185',
        },
        {
          timestamp: 1763516700000,
          price: '181.35216252891722627',
        },
        {
          timestamp: 1763517600000,
          price: '182.432205185352367048',
        },
        {
          timestamp: 1763518500000,
          price: '182.457206172769847159',
        },
        {
          timestamp: 1763519400000,
          price: '182.427204987868871026',
        },
        {
          timestamp: 1763520300000,
          price: '182.497207752637815336',
        },
        {
          timestamp: 1763521200000,
          price: '182.527208937538791468',
        },
        {
          timestamp: 1763522100000,
          price: '182.267198668396998318',
        },
        {
          timestamp: 1763523000000,
          price: '181.707176550245443841',
        },
        {
          timestamp: 1763523900000,
          price: '181.642173982959995553',
        },
        {
          timestamp: 1763524800000,
          price: '181.667174970377475664',
        },
        {
          timestamp: 1763525700000,
          price: '182.117192743892117655',
        },
        {
          timestamp: 1763526600000,
          price: '181.767178920047396106',
        },
        {
          timestamp: 1763527500000,
          price: '181.662174772893979642',
        },
        {
          timestamp: 1763528400000,
          price: '181.462166873554138757',
        },
        {
          timestamp: 1763529300000,
          price: '181.577171415674547266',
        },
        {
          timestamp: 1763530200000,
          price: '181.062151074874456987',
        },
        {
          timestamp: 1763531100000,
          price: '181.462166873554138757',
        },
        {
          timestamp: 1763532000000,
          price: '181.487167860971618868',
        },
        {
          timestamp: 1763532900000,
          price: '181.687175760311459752',
        },
        {
          timestamp: 1763533800000,
          price: '181.397164306268690469',
        },
        {
          timestamp: 1763534700000,
          price: '181.392164108785194447',
        },
        {
          timestamp: 1763535600000,
          price: '182.067190769057157433',
        },
        {
          timestamp: 1763536500000,
          price: '181.857182474750324504',
        },
        {
          timestamp: 1763537400000,
          price: '182.17719511369406992',
        },
        {
          timestamp: 1763538300000,
          price: '182.132193336342605721',
        },
        {
          timestamp: 1763539200000,
          price: '181.967186819387236991',
        },
        {
          timestamp: 1763540100000,
          price: '182.417204592901878982',
        },
        {
          timestamp: 1763541000000,
          price: '182.392203605484398871',
        },
        {
          timestamp: 1763541900000,
          price: '182.122192941375613677',
        },
        {
          timestamp: 1763542800000,
          price: '182.067190769057157433',
        },
        {
          timestamp: 1763543700000,
          price: '181.887183659651300637',
        },
        {
          timestamp: 1763544600000,
          price: '182.010521530897703616',
        },
        {
          timestamp: 1763545500000,
          price: '182.402204000451390915',
        },
        {
          timestamp: 1763546400000,
          price: '182.250054991305083857',
        },
        {
          timestamp: 1763547300000,
          price: '182.587211307340743734',
        },
        {
          timestamp: 1763548200000,
          price: '182.482207160187327269',
        },
        {
          timestamp: 1763549100000,
          price: '182.81922047057495916',
        },
        {
          timestamp: 1763550000000,
          price: '182.712216244428144287',
        },
        {
          timestamp: 1763550900000,
          price: '182.910557077926987598',
        },
        {
          timestamp: 1763551800000,
          price: '183.23723698019522661',
        },
        {
          timestamp: 1763552700000,
          price: '183.290096067872256458',
        },
        {
          timestamp: 1763553600000,
          price: '183.91404371077131418',
        },
        {
          timestamp: 1763554500000,
          price: '184.359781315240083575',
        },
        {
          timestamp: 1763555400000,
          price: '184.612291288156632693',
        },
        {
          timestamp: 1763556300000,
          price: '184.192274699542966834',
        },
        {
          timestamp: 1763557200000,
          price: '184.063269604468769464',
        },
        {
          timestamp: 1763558100000,
          price: '184.709795139084805124',
        },
        {
          timestamp: 1763559000000,
          price: '184.508263179551994652',
        },
        {
          timestamp: 1763559900000,
          price: '184.682294052925577002',
        },
        {
          timestamp: 1763560800000,
          price: '184.310612373305873792',
        },
        {
          timestamp: 1763561700000,
          price: '184.756153970033290143',
        },
        {
          timestamp: 1763562600000,
          price: '184.353948084855837116',
        },
      ],
      totalHolders: 1753,
      sharesMultiplier: '1.000039496699204424',
    },
    underlyingMarket: {
      ticker: 'NVDA',
      name: 'Nvidia Corp',
      priceHigh52w: '212.1899',
      priceLow52w: '86.62',
      volume: '15878694',
      averageVolume: '222821246',
      sharesOutstanding: '171176221',
      marketCap: '4415571920000',
    },
    timestamp: 1763562852818,
  },
  {
    symbol: 'MELIon',
    ticker: 'MELI',
    assetName: 'MercadoLibre',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/melion_160x160.png',
    tags: [
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'technology',
        tagLabel: 'Technology',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'latin-america',
        tagLabel: 'Latin America',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'growth',
        tagLabel: 'Growth',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'large-cap',
        tagLabel: 'Large Cap',
      },
    ],
    createdAt: 1752788125241,
    primaryMarket: {
      symbol: 'MELIon',
      price: '2057.25125',
      priceChange24h: '-1.96875',
      priceChangePct24h: '-0.095606588902594186',
      priceHistory24h: [
        {
          timestamp: 1763397000000,
          price: '2059.22',
        },
        {
          timestamp: 1763397900000,
          price: '2065.715',
        },
        {
          timestamp: 1763398800000,
          price: '2066.77',
        },
        {
          timestamp: 1763399700000,
          price: '2069.11',
        },
        {
          timestamp: 1763400600000,
          price: '2066.42',
        },
        {
          timestamp: 1763401500000,
          price: '2060.45',
        },
        {
          timestamp: 1763402400000,
          price: '2052.53',
        },
        {
          timestamp: 1763403300000,
          price: '2050.246',
        },
        {
          timestamp: 1763404200000,
          price: '2053.783333',
        },
        {
          timestamp: 1763405100000,
          price: '2049.806',
        },
        {
          timestamp: 1763406000000,
          price: '2052.068333',
        },
        {
          timestamp: 1763406900000,
          price: '2050.27',
        },
        {
          timestamp: 1763407800000,
          price: '2050.73',
        },
        {
          timestamp: 1763408700000,
          price: '2049.113333',
        },
        {
          timestamp: 1763409600000,
          price: '2052.14',
        },
        {
          timestamp: 1763410500000,
          price: '2053.67',
        },
        {
          timestamp: 1763411400000,
          price: '2052.68',
        },
        {
          timestamp: 1763412300000,
          price: '2059.12',
        },
        {
          timestamp: 1763413200000,
          price: '2066.75',
        },
        {
          timestamp: 1763414100000,
          price: '2067.532727',
        },
        {
          timestamp: 1763415000000,
          price: '2066.728182',
        },
        {
          timestamp: 1763415900000,
          price: '2062.503333',
        },
        {
          timestamp: 1763416800000,
          price: '2065.453333',
        },
        {
          timestamp: 1763417700000,
          price: '2055',
        },
        {
          timestamp: 1763418600000,
          price: '2050.676667',
        },
        {
          timestamp: 1763419500000,
          price: '2044.042857',
        },
        {
          timestamp: 1763420400000,
          price: '2029.474737',
        },
        {
          timestamp: 1763421300000,
          price: '2047.366667',
        },
        {
          timestamp: 1763422200000,
          price: '2047.366667',
        },
        {
          timestamp: 1763423100000,
          price: '2050.1725',
        },
        {
          timestamp: 1763424000000,
          price: '2049.525',
        },
        {
          timestamp: 1763424900000,
          price: '2045.198',
        },
        {
          timestamp: 1763425800000,
          price: '2045.2475',
        },
        {
          timestamp: 1763426700000,
          price: '2045.07',
        },
        {
          timestamp: 1763427600000,
          price: '2056.195',
        },
        {
          timestamp: 1763428500000,
          price: '2054.12',
        },
        {
          timestamp: 1763429400000,
          price: '2054.48',
        },
        {
          timestamp: 1763430300000,
          price: '2048.51',
        },
        {
          timestamp: 1763431200000,
          price: '2048.51',
        },
        {
          timestamp: 1763432100000,
          price: '2048.52',
        },
        {
          timestamp: 1763433000000,
          price: '2047.515',
        },
        {
          timestamp: 1763433900000,
          price: '2047.515',
        },
        {
          timestamp: 1763434800000,
          price: '2055.005',
        },
        {
          timestamp: 1763435700000,
          price: '2053.49',
        },
        {
          timestamp: 1763436600000,
          price: '2053.21',
        },
        {
          timestamp: 1763437500000,
          price: '2056.74',
        },
        {
          timestamp: 1763438400000,
          price: '2046.81',
        },
        {
          timestamp: 1763439300000,
          price: '2042.455',
        },
        {
          timestamp: 1763440200000,
          price: '2042.455',
        },
        {
          timestamp: 1763441100000,
          price: '2042.455',
        },
        {
          timestamp: 1763442000000,
          price: '2042.455',
        },
        {
          timestamp: 1763442900000,
          price: '2042.455',
        },
        {
          timestamp: 1763443800000,
          price: '2042.455',
        },
        {
          timestamp: 1763444700000,
          price: '2042.46',
        },
        {
          timestamp: 1763445600000,
          price: '2042.46',
        },
        {
          timestamp: 1763446500000,
          price: '2041.25',
        },
        {
          timestamp: 1763447400000,
          price: '2039.06',
        },
        {
          timestamp: 1763448300000,
          price: '2038.185',
        },
        {
          timestamp: 1763449200000,
          price: '2036.61',
        },
        {
          timestamp: 1763450100000,
          price: '2037.065',
        },
        {
          timestamp: 1763451000000,
          price: '2037.88',
        },
        {
          timestamp: 1763451900000,
          price: '2041.325',
        },
        {
          timestamp: 1763452800000,
          price: '2041.95',
        },
        {
          timestamp: 1763453700000,
          price: '2041.95',
        },
        {
          timestamp: 1763454600000,
          price: '2043.45',
        },
        {
          timestamp: 1763455500000,
          price: '2043.965',
        },
        {
          timestamp: 1763456400000,
          price: '2054.093333',
        },
        {
          timestamp: 1763457300000,
          price: '2052.9725',
        },
        {
          timestamp: 1763458200000,
          price: '2052.3475',
        },
        {
          timestamp: 1763459100000,
          price: '2053.1225',
        },
        {
          timestamp: 1763460000000,
          price: '2045.67',
        },
        {
          timestamp: 1763460900000,
          price: '2050.925',
        },
        {
          timestamp: 1763461800000,
          price: '2051.91',
        },
        {
          timestamp: 1763462700000,
          price: '2051.905',
        },
        {
          timestamp: 1763463600000,
          price: '2051.895',
        },
        {
          timestamp: 1763464500000,
          price: '2051.89',
        },
        {
          timestamp: 1763465400000,
          price: '2052.23',
        },
        {
          timestamp: 1763466300000,
          price: '2052.01',
        },
        {
          timestamp: 1763467200000,
          price: '2048.88',
        },
        {
          timestamp: 1763468100000,
          price: '2048.89',
        },
        {
          timestamp: 1763469000000,
          price: '2046.8',
        },
        {
          timestamp: 1763469900000,
          price: '2043.65',
        },
        {
          timestamp: 1763470800000,
          price: '2047.01',
        },
        {
          timestamp: 1763471700000,
          price: '2046.88',
        },
        {
          timestamp: 1763472600000,
          price: '2045.633333',
        },
        {
          timestamp: 1763473500000,
          price: '2036.11',
        },
        {
          timestamp: 1763474400000,
          price: '2040.81',
        },
        {
          timestamp: 1763475300000,
          price: '2044.426667',
        },
        {
          timestamp: 1763476200000,
          price: '2066.33',
        },
        {
          timestamp: 1763477100000,
          price: '2061.33',
        },
        {
          timestamp: 1763478000000,
          price: '2058.48',
        },
        {
          timestamp: 1763478900000,
          price: '2054.17',
        },
        {
          timestamp: 1763479800000,
          price: '2046.04',
        },
        {
          timestamp: 1763480700000,
          price: '2042.46',
        },
        {
          timestamp: 1763481600000,
          price: '2052.43',
        },
        {
          timestamp: 1763482500000,
          price: '2051.27',
        },
        {
          timestamp: 1763483400000,
          price: '2057.25125',
        },
      ],
      totalHolders: 38,
      sharesMultiplier: '1',
    },
    underlyingMarket: {
      ticker: 'MELI',
      name: 'Mercado Libre, Inc',
      priceHigh52w: '2645.22',
      priceLow52w: '1646',
      volume: '138161',
      averageVolume: '415158',
      sharesOutstanding: '0',
      marketCap: '104320605345',
    },
    timestamp: 1763483707696,
  },
  {
    symbol: 'SBUXon',
    ticker: 'SBUX',
    assetName: 'Starbucks',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/sbuxon_160x160.png',
    tags: [
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'dividend',
        tagLabel: 'Dividend',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'consumer-discretionary',
        tagLabel: 'Consumer Discretionary',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'us',
        tagLabel: 'US',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'value',
        tagLabel: 'Value',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'large-cap',
        tagLabel: 'Large Cap',
      },
    ],
    createdAt: 1752788006028,
    primaryMarket: {
      symbol: 'SBUXon',
      price: '83.565172694149028686',
      priceChange24h: '-1.89029987761090171',
      priceChangePct24h: '-2.212029049425185969',
      priceHistory24h: [
        {
          timestamp: 1763397000000,
          price: '85.455472571759930397',
        },
        {
          timestamp: 1763397900000,
          price: '85.463010321832415175',
        },
        {
          timestamp: 1763398800000,
          price: '85.571888598979414305',
        },
        {
          timestamp: 1763399700000,
          price: '85.704218324151928077',
        },
        {
          timestamp: 1763400600000,
          price: '85.598689823137141182',
        },
        {
          timestamp: 1763401500000,
          price: '85.367532154247607984',
        },
        {
          timestamp: 1763402400000,
          price: '85.292154653522760202',
        },
        {
          timestamp: 1763403300000,
          price: '85.149774594920266726',
        },
        {
          timestamp: 1763404200000,
          price: '84.913257083212525352',
        },
        {
          timestamp: 1763405100000,
          price: '84.548429979704262087',
        },
        {
          timestamp: 1763406000000,
          price: '84.473052478979414305',
        },
        {
          timestamp: 1763406900000,
          price: '84.402700144969556375',
        },
        {
          timestamp: 1763407800000,
          price: '84.318947701397506506',
        },
        {
          timestamp: 1763408700000,
          price: '84.018777407944331673',
        },
        {
          timestamp: 1763409600000,
          price: '83.998676741084372264',
        },
        {
          timestamp: 1763410500000,
          price: '83.995661641055378353',
        },
        {
          timestamp: 1763411400000,
          price: '84.1062153087851551',
        },
        {
          timestamp: 1763412300000,
          price: '84.117075699089591168',
        },
        {
          timestamp: 1763413200000,
          price: '84.231844476659901403',
        },
        {
          timestamp: 1763414100000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763415000000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763415900000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763416800000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763417700000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763418600000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763419500000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763420400000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763421300000,
          price: '84.062664198933024047',
        },
        {
          timestamp: 1763422200000,
          price: '84.261995476949840516',
        },
        {
          timestamp: 1763423100000,
          price: '84.218444367097709463',
        },
        {
          timestamp: 1763424000000,
          price: '84.087790032507973308',
        },
        {
          timestamp: 1763424900000,
          price: '84.087790032507973308',
        },
        {
          timestamp: 1763425800000,
          price: '84.087790032507973308',
        },
        {
          timestamp: 1763426700000,
          price: '84.161492142650043473',
        },
        {
          timestamp: 1763427600000,
          price: '84.005711974485358057',
        },
        {
          timestamp: 1763428500000,
          price: '84.091139808640185543',
        },
        {
          timestamp: 1763429400000,
          price: '84.282096143809799924',
        },
        {
          timestamp: 1763430300000,
          price: '84.322297477529718741',
        },
        {
          timestamp: 1763431200000,
          price: '84.322297477529718741',
        },
        {
          timestamp: 1763432100000,
          price: '84.417775645114525932',
        },
        {
          timestamp: 1763433000000,
          price: '84.292146477239779629',
        },
        {
          timestamp: 1763433900000,
          price: '84.322297477529718741',
        },
        {
          timestamp: 1763434800000,
          price: '84.267020643664830368',
        },
        {
          timestamp: 1763435700000,
          price: '84.267020643664830368',
        },
        {
          timestamp: 1763436600000,
          price: '84.236869643374891255',
        },
        {
          timestamp: 1763437500000,
          price: '84.231844476659901403',
        },
        {
          timestamp: 1763438400000,
          price: '84.166517309365033325',
        },
        {
          timestamp: 1763439300000,
          price: '84.071039141780226135',
        },
        {
          timestamp: 1763440200000,
          price: '84.071039141780226135',
        },
        {
          timestamp: 1763441100000,
          price: '83.995661641055378353',
        },
        {
          timestamp: 1763442000000,
          price: '83.980586140910408797',
        },
        {
          timestamp: 1763442900000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763443800000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763444700000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763445600000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763446500000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763447400000,
          price: '83.960485474050449388',
        },
        {
          timestamp: 1763448300000,
          price: '83.960485474050449388',
        },
        {
          timestamp: 1763449200000,
          price: '83.975560974195418944',
        },
        {
          timestamp: 1763450100000,
          price: '84.040888141490287022',
        },
        {
          timestamp: 1763451000000,
          price: '84.081089475210205839',
        },
        {
          timestamp: 1763451900000,
          price: '83.990636474340388501',
        },
        {
          timestamp: 1763452800000,
          price: '84.121290808930124656',
        },
        {
          timestamp: 1763453700000,
          price: '84.111240475500144952',
        },
        {
          timestamp: 1763454600000,
          price: '84.171542476080023178',
        },
        {
          timestamp: 1763455500000,
          price: '84.171542476080023178',
        },
        {
          timestamp: 1763456400000,
          price: '84.07438891791243837',
        },
        {
          timestamp: 1763457300000,
          price: '84.168192699947810942',
        },
        {
          timestamp: 1763458200000,
          price: '84.020787474630327614',
        },
        {
          timestamp: 1763459100000,
          price: '84.071039141780226135',
        },
        {
          timestamp: 1763460000000,
          price: '83.921959530913308188',
        },
        {
          timestamp: 1763460900000,
          price: '83.972545874166425033',
        },
        {
          timestamp: 1763461800000,
          price: '83.945409973905479832',
        },
        {
          timestamp: 1763462700000,
          price: '83.977236364778196561',
        },
        {
          timestamp: 1763463600000,
          price: '83.970535807480429092',
        },
        {
          timestamp: 1763464500000,
          price: '83.957135697918237153',
        },
        {
          timestamp: 1763465400000,
          price: '83.960485474050449388',
        },
        {
          timestamp: 1763466300000,
          price: '83.960485474050449388',
        },
        {
          timestamp: 1763467200000,
          price: '83.970535807480429092',
        },
        {
          timestamp: 1763468100000,
          price: '83.970535807480429092',
        },
        {
          timestamp: 1763469000000,
          price: '83.867519889823137124',
        },
        {
          timestamp: 1763469900000,
          price: '83.612073580133371974',
        },
        {
          timestamp: 1763470800000,
          price: '83.702526581003189313',
        },
        {
          timestamp: 1763471700000,
          price: '83.694151638155987225',
        },
        {
          timestamp: 1763472600000,
          price: '83.759478805450855303',
        },
        {
          timestamp: 1763473500000,
          price: '83.568522470281240922',
        },
        {
          timestamp: 1763474400000,
          price: '83.568522470281240922',
        },
        {
          timestamp: 1763475300000,
          price: '83.920284140330530571',
        },
        {
          timestamp: 1763476200000,
          price: '83.031834665120324714',
        },
        {
          timestamp: 1763477100000,
          price: '83.123795216004639008',
        },
        {
          timestamp: 1763478000000,
          price: '83.236861467091910681',
        },
        {
          timestamp: 1763478900000,
          price: '83.022454688930124656',
        },
        {
          timestamp: 1763479800000,
          price: '83.052605689220063769',
        },
        {
          timestamp: 1763480700000,
          price: '83.096156799072194822',
        },
        {
          timestamp: 1763481600000,
          price: '83.457968802551464175',
        },
        {
          timestamp: 1763482500000,
          price: '83.669025804581037965',
        },
        {
          timestamp: 1763483400000,
          price: '83.565172694149028686',
        },
      ],
      totalHolders: 37,
      sharesMultiplier: '1.005033342997970426',
    },
    underlyingMarket: {
      ticker: 'SBUX',
      name: 'Starbucks Corp',
      priceHigh52w: '117.46',
      priceLow52w: '75.5',
      volume: '2602101',
      averageVolume: '10035282',
      sharesOutstanding: '764103540',
      marketCap: '95163899000',
    },
    timestamp: 1763483719738,
  },
  {
    symbol: 'CMGon',
    ticker: 'CMG',
    assetName: 'Chipotle',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/cmgon_160x160.png',
    tags: [
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'consumer-discretionary',
        tagLabel: 'Consumer Discretionary',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'us',
        tagLabel: 'US',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'growth',
        tagLabel: 'Growth',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'large-cap',
        tagLabel: 'Large Cap',
      },
    ],
    createdAt: 1752788010821,
    primaryMarket: {
      symbol: 'CMGon',
      price: '30.717895',
      priceChange24h: '-0.26421',
      priceChangePct24h: '-0.852782598212742485',
      priceHistory24h: [
        {
          timestamp: 1763397000000,
          price: '30.982105',
        },
        {
          timestamp: 1763397900000,
          price: '31.026786',
        },
        {
          timestamp: 1763398800000,
          price: '31.033529',
        },
        {
          timestamp: 1763399700000,
          price: '31.122571',
        },
        {
          timestamp: 1763400600000,
          price: '31.104667',
        },
        {
          timestamp: 1763401500000,
          price: '31.056',
        },
        {
          timestamp: 1763402400000,
          price: '31.00625',
        },
        {
          timestamp: 1763403300000,
          price: '30.905357',
        },
        {
          timestamp: 1763404200000,
          price: '30.804286',
        },
        {
          timestamp: 1763405100000,
          price: '30.643714',
        },
        {
          timestamp: 1763406000000,
          price: '30.577',
        },
        {
          timestamp: 1763406900000,
          price: '30.566563',
        },
        {
          timestamp: 1763407800000,
          price: '30.522703',
        },
        {
          timestamp: 1763408700000,
          price: '30.394167',
        },
        {
          timestamp: 1763409600000,
          price: '30.275333',
        },
        {
          timestamp: 1763410500000,
          price: '30.424667',
        },
        {
          timestamp: 1763411400000,
          price: '30.402553',
        },
        {
          timestamp: 1763412300000,
          price: '30.526575',
        },
        {
          timestamp: 1763413200000,
          price: '30.51',
        },
        {
          timestamp: 1763414100000,
          price: '30.518333',
        },
        {
          timestamp: 1763415000000,
          price: '30.566667',
        },
        {
          timestamp: 1763415900000,
          price: '30.544444',
        },
        {
          timestamp: 1763416800000,
          price: '30.5375',
        },
        {
          timestamp: 1763417700000,
          price: '30.541667',
        },
        {
          timestamp: 1763418600000,
          price: '30.541667',
        },
        {
          timestamp: 1763419500000,
          price: '30.463235',
        },
        {
          timestamp: 1763420400000,
          price: '30.478571',
        },
        {
          timestamp: 1763421300000,
          price: '30.455357',
        },
        {
          timestamp: 1763422200000,
          price: '30.545455',
        },
        {
          timestamp: 1763423100000,
          price: '30.535294',
        },
        {
          timestamp: 1763424000000,
          price: '30.526471',
        },
        {
          timestamp: 1763424900000,
          price: '30.505455',
        },
        {
          timestamp: 1763425800000,
          price: '30.453103',
        },
        {
          timestamp: 1763426700000,
          price: '30.451186',
        },
        {
          timestamp: 1763427600000,
          price: '30.505',
        },
        {
          timestamp: 1763428500000,
          price: '30.58',
        },
        {
          timestamp: 1763429400000,
          price: '30.585',
        },
        {
          timestamp: 1763430300000,
          price: '30.635',
        },
        {
          timestamp: 1763431200000,
          price: '30.615',
        },
        {
          timestamp: 1763432100000,
          price: '30.6',
        },
        {
          timestamp: 1763433000000,
          price: '30.57',
        },
        {
          timestamp: 1763433900000,
          price: '30.635',
        },
        {
          timestamp: 1763434800000,
          price: '30.53',
        },
        {
          timestamp: 1763435700000,
          price: '30.5',
        },
        {
          timestamp: 1763436600000,
          price: '30.49',
        },
        {
          timestamp: 1763437500000,
          price: '30.47',
        },
        {
          timestamp: 1763438400000,
          price: '30.47',
        },
        {
          timestamp: 1763439300000,
          price: '30.385',
        },
        {
          timestamp: 1763440200000,
          price: '30.39',
        },
        {
          timestamp: 1763441100000,
          price: '30.425',
        },
        {
          timestamp: 1763442000000,
          price: '30.405',
        },
        {
          timestamp: 1763442900000,
          price: '30.395',
        },
        {
          timestamp: 1763443800000,
          price: '30.42',
        },
        {
          timestamp: 1763444700000,
          price: '30.43',
        },
        {
          timestamp: 1763445600000,
          price: '30.475',
        },
        {
          timestamp: 1763446500000,
          price: '30.47',
        },
        {
          timestamp: 1763447400000,
          price: '30.415',
        },
        {
          timestamp: 1763448300000,
          price: '30.355',
        },
        {
          timestamp: 1763449200000,
          price: '30.32',
        },
        {
          timestamp: 1763450100000,
          price: '30.32',
        },
        {
          timestamp: 1763451000000,
          price: '30.355',
        },
        {
          timestamp: 1763451900000,
          price: '30.38',
        },
        {
          timestamp: 1763452800000,
          price: '30.38',
        },
        {
          timestamp: 1763453700000,
          price: '30.395',
        },
        {
          timestamp: 1763454600000,
          price: '30.395',
        },
        {
          timestamp: 1763455500000,
          price: '30.37',
        },
        {
          timestamp: 1763456400000,
          price: '30.492632',
        },
        {
          timestamp: 1763457300000,
          price: '30.492632',
        },
        {
          timestamp: 1763458200000,
          price: '30.480714',
        },
        {
          timestamp: 1763459100000,
          price: '30.480714',
        },
        {
          timestamp: 1763460000000,
          price: '30.480714',
        },
        {
          timestamp: 1763460900000,
          price: '30.492222',
        },
        {
          timestamp: 1763461800000,
          price: '30.492222',
        },
        {
          timestamp: 1763462700000,
          price: '30.492222',
        },
        {
          timestamp: 1763463600000,
          price: '30.492222',
        },
        {
          timestamp: 1763464500000,
          price: '30.492222',
        },
        {
          timestamp: 1763465400000,
          price: '30.492222',
        },
        {
          timestamp: 1763466300000,
          price: '30.492222',
        },
        {
          timestamp: 1763467200000,
          price: '30.403333',
        },
        {
          timestamp: 1763468100000,
          price: '30.405',
        },
        {
          timestamp: 1763469000000,
          price: '30.405',
        },
        {
          timestamp: 1763469900000,
          price: '30.375',
        },
        {
          timestamp: 1763470800000,
          price: '30.35',
        },
        {
          timestamp: 1763471700000,
          price: '30.36',
        },
        {
          timestamp: 1763472600000,
          price: '30.368',
        },
        {
          timestamp: 1763473500000,
          price: '30.4125',
        },
        {
          timestamp: 1763474400000,
          price: '30.4125',
        },
        {
          timestamp: 1763475300000,
          price: '30.375',
        },
        {
          timestamp: 1763476200000,
          price: '30.769',
        },
        {
          timestamp: 1763477100000,
          price: '30.985',
        },
        {
          timestamp: 1763478000000,
          price: '30.865',
        },
        {
          timestamp: 1763478900000,
          price: '30.631429',
        },
        {
          timestamp: 1763479800000,
          price: '30.59125',
        },
        {
          timestamp: 1763480700000,
          price: '30.517647',
        },
        {
          timestamp: 1763481600000,
          price: '30.66',
        },
        {
          timestamp: 1763482500000,
          price: '30.7176',
        },
        {
          timestamp: 1763483400000,
          price: '30.717895',
        },
      ],
      totalHolders: 65,
      sharesMultiplier: '1',
    },
    underlyingMarket: {
      ticker: 'CMG',
      name: 'Chipotle Mexican Grill, Inc.',
      priceHigh52w: '66.74',
      priceLow52w: '29.75',
      volume: '6004457',
      averageVolume: '15442118',
      sharesOutstanding: '7878788',
      marketCap: '40369147340',
    },
    timestamp: 1763483692063,
  },
  {
    symbol: 'EQIXon',
    ticker: 'EQIX',
    assetName: 'Equinix',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/eqixon_160x160.png',
    tags: [
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'dividend',
        tagLabel: 'Dividend',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'real-estate-sector',
        tagLabel: 'Real Estate Sector',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'us',
        tagLabel: 'US',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'growth',
        tagLabel: 'Growth',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'large-cap',
        tagLabel: 'Large Cap',
      },
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
    ],
    createdAt: 1752787968996,
    primaryMarket: {
      symbol: 'EQIXon',
      price: '774.135',
      priceChange24h: '-8.383',
      priceChangePct24h: '-1.071285261169711112',
      priceHistory24h: [
        {
          timestamp: 1763397000000,
          price: '782.518',
        },
        {
          timestamp: 1763397900000,
          price: '784.62',
        },
        {
          timestamp: 1763398800000,
          price: '783.206667',
        },
        {
          timestamp: 1763399700000,
          price: '782.94',
        },
        {
          timestamp: 1763400600000,
          price: '782.825',
        },
        {
          timestamp: 1763401500000,
          price: '780.23',
        },
        {
          timestamp: 1763402400000,
          price: '778.59',
        },
        {
          timestamp: 1763403300000,
          price: '777.84',
        },
        {
          timestamp: 1763404200000,
          price: '776.536667',
        },
        {
          timestamp: 1763405100000,
          price: '775.25',
        },
        {
          timestamp: 1763406000000,
          price: '775.7975',
        },
        {
          timestamp: 1763406900000,
          price: '775.046',
        },
        {
          timestamp: 1763407800000,
          price: '775.292',
        },
        {
          timestamp: 1763408700000,
          price: '774.69',
        },
        {
          timestamp: 1763409600000,
          price: '774.635',
        },
        {
          timestamp: 1763410500000,
          price: '773.53',
        },
        {
          timestamp: 1763411400000,
          price: '772.523333',
        },
        {
          timestamp: 1763412300000,
          price: '776.95',
        },
        {
          timestamp: 1763413200000,
          price: '774.615',
        },
        {
          timestamp: 1763414100000,
          price: '774.615',
        },
        {
          timestamp: 1763415000000,
          price: '774.615',
        },
        {
          timestamp: 1763415900000,
          price: '778.615',
        },
        {
          timestamp: 1763416800000,
          price: '778.615',
        },
        {
          timestamp: 1763417700000,
          price: '776.25',
        },
        {
          timestamp: 1763418600000,
          price: '776.25',
        },
        {
          timestamp: 1763419500000,
          price: '776.25',
        },
        {
          timestamp: 1763420400000,
          price: '788.55',
        },
        {
          timestamp: 1763421300000,
          price: '782.1',
        },
        {
          timestamp: 1763422200000,
          price: '782.1',
        },
        {
          timestamp: 1763423100000,
          price: '782.1',
        },
        {
          timestamp: 1763424000000,
          price: '782.1',
        },
        {
          timestamp: 1763424900000,
          price: '776.6',
        },
        {
          timestamp: 1763425800000,
          price: '774.115',
        },
        {
          timestamp: 1763426700000,
          price: '774.115',
        },
        {
          timestamp: 1763427600000,
          price: '780.005',
        },
        {
          timestamp: 1763428500000,
          price: '782.005',
        },
        {
          timestamp: 1763429400000,
          price: '782.785',
        },
        {
          timestamp: 1763430300000,
          price: '782.785',
        },
        {
          timestamp: 1763431200000,
          price: '781.84',
        },
        {
          timestamp: 1763432100000,
          price: '781.84',
        },
        {
          timestamp: 1763433000000,
          price: '782.04',
        },
        {
          timestamp: 1763433900000,
          price: '782.045',
        },
        {
          timestamp: 1763434800000,
          price: '782.12',
        },
        {
          timestamp: 1763435700000,
          price: '782.02',
        },
        {
          timestamp: 1763436600000,
          price: '782.02',
        },
        {
          timestamp: 1763437500000,
          price: '782.02',
        },
        {
          timestamp: 1763438400000,
          price: '782.02',
        },
        {
          timestamp: 1763439300000,
          price: '782.015',
        },
        {
          timestamp: 1763440200000,
          price: '782.015',
        },
        {
          timestamp: 1763441100000,
          price: '782.015',
        },
        {
          timestamp: 1763442000000,
          price: '782.015',
        },
        {
          timestamp: 1763442900000,
          price: '782.015',
        },
        {
          timestamp: 1763443800000,
          price: '782.015',
        },
        {
          timestamp: 1763444700000,
          price: '782.015',
        },
        {
          timestamp: 1763445600000,
          price: '781.815',
        },
        {
          timestamp: 1763446500000,
          price: '781.815',
        },
        {
          timestamp: 1763447400000,
          price: '781.815',
        },
        {
          timestamp: 1763448300000,
          price: '781.815',
        },
        {
          timestamp: 1763449200000,
          price: '781.815',
        },
        {
          timestamp: 1763450100000,
          price: '781.815',
        },
        {
          timestamp: 1763451000000,
          price: '781.82',
        },
        {
          timestamp: 1763451900000,
          price: '781.78',
        },
        {
          timestamp: 1763452800000,
          price: '781.78',
        },
        {
          timestamp: 1763453700000,
          price: '781.785',
        },
        {
          timestamp: 1763454600000,
          price: '779.295',
        },
        {
          timestamp: 1763455500000,
          price: '778.9',
        },
        {
          timestamp: 1763456400000,
          price: '769.5',
        },
        {
          timestamp: 1763457300000,
          price: '769.5',
        },
        {
          timestamp: 1763458200000,
          price: '779.115',
        },
        {
          timestamp: 1763459100000,
          price: '779.115',
        },
        {
          timestamp: 1763460000000,
          price: '769.5',
        },
        {
          timestamp: 1763460900000,
          price: '800.61',
        },
        {
          timestamp: 1763461800000,
          price: '769.5',
        },
        {
          timestamp: 1763462700000,
          price: '769.5',
        },
        {
          timestamp: 1763463600000,
          price: '769.5',
        },
        {
          timestamp: 1763464500000,
          price: '769.5',
        },
        {
          timestamp: 1763465400000,
          price: '769.5',
        },
        {
          timestamp: 1763466300000,
          price: '769.5',
        },
        {
          timestamp: 1763467200000,
          price: '783.54',
        },
        {
          timestamp: 1763468100000,
          price: '780.666667',
        },
        {
          timestamp: 1763469000000,
          price: '780.666667',
        },
        {
          timestamp: 1763469900000,
          price: '783.286667',
        },
        {
          timestamp: 1763470800000,
          price: '780.666667',
        },
        {
          timestamp: 1763471700000,
          price: '773.5',
        },
        {
          timestamp: 1763472600000,
          price: '773.5',
        },
        {
          timestamp: 1763473500000,
          price: '773.5',
        },
        {
          timestamp: 1763474400000,
          price: '773.5',
        },
        {
          timestamp: 1763475300000,
          price: '780.173333',
        },
        {
          timestamp: 1763476200000,
          price: '779.073333',
        },
        {
          timestamp: 1763477100000,
          price: '776.278',
        },
        {
          timestamp: 1763478000000,
          price: '774.866667',
        },
        {
          timestamp: 1763478900000,
          price: '774.054286',
        },
        {
          timestamp: 1763479800000,
          price: '773.265',
        },
        {
          timestamp: 1763480700000,
          price: '770.813333',
        },
        {
          timestamp: 1763481600000,
          price: '774.87',
        },
        {
          timestamp: 1763482500000,
          price: '775.42',
        },
        {
          timestamp: 1763483400000,
          price: '774.135',
        },
      ],
      totalHolders: 29,
      sharesMultiplier: '1',
    },
    underlyingMarket: {
      ticker: 'EQIX',
      name: 'Equinix, Inc. Common Stock REIT',
      priceHigh52w: '994.03',
      priceLow52w: '701.41',
      volume: '83714',
      averageVolume: '576490',
      sharesOutstanding: '0',
      marketCap: '76278800277',
    },
    timestamp: 1763483694636,
  },
  {
    symbol: 'HOODon',
    ticker: 'HOOD',
    assetName: 'Robinhood Markets',
    iconSrc: 'https://cdn.ondo.finance/tokens/logos/hoodon_160x160.png',
    tags: [
      {
        categoryLayer: '2',
        categorySlug: 'instrument-type',
        categoryLabel: 'Instrument Type',
        tagSlug: 'stock',
        tagLabel: 'Stock',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'mid-cap',
        tagLabel: 'Mid Cap',
      },
      {
        categoryLayer: '1',
        categorySlug: 'asset-class',
        categoryLabel: 'Asset Class',
        tagSlug: 'equities',
        tagLabel: 'Equities',
      },
      {
        categoryLayer: '3a',
        categorySlug: 'sector-industry',
        categoryLabel: 'Sector/Industry',
        tagSlug: 'financials',
        tagLabel: 'Financials',
      },
      {
        categoryLayer: '4',
        categorySlug: 'region-market-exposure',
        categoryLabel: 'Region / Market Exposure',
        tagSlug: 'us',
        tagLabel: 'US',
      },
      {
        categoryLayer: '3b',
        categorySlug: 'type-factor-risk-profile',
        categoryLabel: 'Type/Factor/Risk Profile',
        tagSlug: 'growth',
        tagLabel: 'Growth',
      },
    ],
    createdAt: 1752788026148,
    primaryMarket: {
      symbol: 'HOODon',
      price: '116.823333',
      priceChange24h: '-0.706667',
      priceChangePct24h: '-0.601265208882838424',
      priceHistory24h: [
        {
          timestamp: 1763397000000,
          price: '117.53',
        },
        {
          timestamp: 1763397900000,
          price: '118.454545',
        },
        {
          timestamp: 1763398800000,
          price: '117.83',
        },
        {
          timestamp: 1763399700000,
          price: '117.586667',
        },
        {
          timestamp: 1763400600000,
          price: '117.21',
        },
        {
          timestamp: 1763401500000,
          price: '116.615',
        },
        {
          timestamp: 1763402400000,
          price: '116.19',
        },
        {
          timestamp: 1763403300000,
          price: '115.666667',
        },
        {
          timestamp: 1763404200000,
          price: '116.02',
        },
        {
          timestamp: 1763405100000,
          price: '115.008182',
        },
        {
          timestamp: 1763406000000,
          price: '114.655',
        },
        {
          timestamp: 1763406900000,
          price: '113.95',
        },
        {
          timestamp: 1763407800000,
          price: '113.28',
        },
        {
          timestamp: 1763408700000,
          price: '113.1825',
        },
        {
          timestamp: 1763409600000,
          price: '112.895',
        },
        {
          timestamp: 1763410500000,
          price: '113.894',
        },
        {
          timestamp: 1763411400000,
          price: '113.82',
        },
        {
          timestamp: 1763412300000,
          price: '115.965',
        },
        {
          timestamp: 1763413200000,
          price: '116.958571',
        },
        {
          timestamp: 1763414100000,
          price: '116.186',
        },
        {
          timestamp: 1763415000000,
          price: '116.011111',
        },
        {
          timestamp: 1763415900000,
          price: '115.673333',
        },
        {
          timestamp: 1763416800000,
          price: '115.575',
        },
        {
          timestamp: 1763417700000,
          price: '115.4875',
        },
        {
          timestamp: 1763418600000,
          price: '115.4',
        },
        {
          timestamp: 1763419500000,
          price: '115.231304',
        },
        {
          timestamp: 1763420400000,
          price: '115.5175',
        },
        {
          timestamp: 1763421300000,
          price: '115.494118',
        },
        {
          timestamp: 1763422200000,
          price: '115.488667',
        },
        {
          timestamp: 1763423100000,
          price: '115.42',
        },
        {
          timestamp: 1763424000000,
          price: '115.45',
        },
        {
          timestamp: 1763424900000,
          price: '115.325',
        },
        {
          timestamp: 1763425800000,
          price: '114.423333',
        },
        {
          timestamp: 1763426700000,
          price: '114.878',
        },
        {
          timestamp: 1763427600000,
          price: '115.12',
        },
        {
          timestamp: 1763428500000,
          price: '115.055',
        },
        {
          timestamp: 1763429400000,
          price: '115.56',
        },
        {
          timestamp: 1763430300000,
          price: '115.275',
        },
        {
          timestamp: 1763431200000,
          price: '115.005',
        },
        {
          timestamp: 1763432100000,
          price: '114.495',
        },
        {
          timestamp: 1763433000000,
          price: '114.385',
        },
        {
          timestamp: 1763433900000,
          price: '113.485',
        },
        {
          timestamp: 1763434800000,
          price: '113.085',
        },
        {
          timestamp: 1763435700000,
          price: '113.57',
        },
        {
          timestamp: 1763436600000,
          price: '113.11',
        },
        {
          timestamp: 1763437500000,
          price: '112.36',
        },
        {
          timestamp: 1763438400000,
          price: '112.125',
        },
        {
          timestamp: 1763439300000,
          price: '112.595',
        },
        {
          timestamp: 1763440200000,
          price: '112.59',
        },
        {
          timestamp: 1763441100000,
          price: '112.99',
        },
        {
          timestamp: 1763442000000,
          price: '113.145',
        },
        {
          timestamp: 1763442900000,
          price: '113.385',
        },
        {
          timestamp: 1763443800000,
          price: '113.345',
        },
        {
          timestamp: 1763444700000,
          price: '113.125',
        },
        {
          timestamp: 1763445600000,
          price: '112.985',
        },
        {
          timestamp: 1763446500000,
          price: '112.925',
        },
        {
          timestamp: 1763447400000,
          price: '112.675',
        },
        {
          timestamp: 1763448300000,
          price: '112.725',
        },
        {
          timestamp: 1763449200000,
          price: '112.82',
        },
        {
          timestamp: 1763450100000,
          price: '113.005',
        },
        {
          timestamp: 1763451000000,
          price: '113.635',
        },
        {
          timestamp: 1763451900000,
          price: '114.015',
        },
        {
          timestamp: 1763452800000,
          price: '114.3',
        },
        {
          timestamp: 1763453700000,
          price: '114.21',
        },
        {
          timestamp: 1763454600000,
          price: '115.115',
        },
        {
          timestamp: 1763455500000,
          price: '114.76',
        },
        {
          timestamp: 1763456400000,
          price: '114.655',
        },
        {
          timestamp: 1763457300000,
          price: '114.6',
        },
        {
          timestamp: 1763458200000,
          price: '114.492',
        },
        {
          timestamp: 1763459100000,
          price: '114.848',
        },
        {
          timestamp: 1763460000000,
          price: '114.642857',
        },
        {
          timestamp: 1763460900000,
          price: '114.396',
        },
        {
          timestamp: 1763461800000,
          price: '114.85',
        },
        {
          timestamp: 1763462700000,
          price: '114.73',
        },
        {
          timestamp: 1763463600000,
          price: '114.49',
        },
        {
          timestamp: 1763464500000,
          price: '114.583333',
        },
        {
          timestamp: 1763465400000,
          price: '114.036667',
        },
        {
          timestamp: 1763466300000,
          price: '114.273333',
        },
        {
          timestamp: 1763467200000,
          price: '113.676667',
        },
        {
          timestamp: 1763468100000,
          price: '112.84',
        },
        {
          timestamp: 1763469000000,
          price: '113.846667',
        },
        {
          timestamp: 1763469900000,
          price: '111.991667',
        },
        {
          timestamp: 1763470800000,
          price: '112.65',
        },
        {
          timestamp: 1763471700000,
          price: '113.013',
        },
        {
          timestamp: 1763472600000,
          price: '113.45',
        },
        {
          timestamp: 1763473500000,
          price: '113.5675',
        },
        {
          timestamp: 1763474400000,
          price: '113.325',
        },
        {
          timestamp: 1763475300000,
          price: '113.641536',
        },
        {
          timestamp: 1763476200000,
          price: '113.87',
        },
        {
          timestamp: 1763477100000,
          price: '113.52',
        },
        {
          timestamp: 1763478000000,
          price: '113.5925',
        },
        {
          timestamp: 1763478900000,
          price: '113.89',
        },
        {
          timestamp: 1763479800000,
          price: '114.05',
        },
        {
          timestamp: 1763480700000,
          price: '113.863333',
        },
        {
          timestamp: 1763481600000,
          price: '115.653333',
        },
        {
          timestamp: 1763482500000,
          price: '116.5325',
        },
        {
          timestamp: 1763483400000,
          price: '116.823333',
        },
      ],
      totalHolders: 89,
      sharesMultiplier: '1',
    },
    underlyingMarket: {
      ticker: 'HOOD',
      name: 'Robinhood Markets, Inc. Class A Common Stock',
      priceHigh52w: '153.8599',
      priceLow52w: '29.66',
      volume: '14499194',
      averageVolume: '38165234',
      sharesOutstanding: '0',
      marketCap: '104278933138',
    },
    timestamp: 1763483696274,
  },
];
