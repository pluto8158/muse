export interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  price: string;
  image: string;
  category: string;
  year: string;
  medium: string;
  size: string;
  description: string;
  likes: number;
  comments: number;
}

export interface CartItem extends Artwork {
  quantity: number;
}

export const trendingArtworks: Artwork[] = [
  {
    id: '1',
    title: '沉静之碑',
    artist: '林子涵',
    artistId: '1',
    price: '¥85,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKzlPssvWD_URTW5Uafv6fcZpu5wDYzFtK_PC3qUH6nKUjfwvobpHyk3cQ4KbZ6OW_BRacKoIkzfwDGKPUVBOX6wlxR7Ws7YfU2G3_mJR_J6JIQU3bJME2_h1vpcDNRTgLTBz4GJzrssbEKIJ8gF7-sd_GqevLMhuIeoZtTHvgIGIG_YZaPSoBH1exSkoYAlKB2h-Ejcy2wtymLiPs2o9OXZRMf5wbuKAhmbUeAUv87r_GQmkZTHXZqhPTaDY4LWLCVB_0dlpPUn8',
    category: '雕塑',
    year: '2023',
    medium: '数字雕塑',
    size: '80 x 60 x 40 cm',
    description: '一幅极简主义的数字艺术品，展示了在巨大的炭灰色空间中一座孤独的白色雕塑。',
    likes: 1200,
    comments: 86
  },
  {
    id: '2',
    title: '城市霓虹',
    artist: '张伟博',
    artistId: '2',
    price: '¥62,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaVxWLpb6sPQx0LaV47TOP9vY-CgDoggRKe8ImuGxfNB72q6SdhCupo9IMIlsgmujwAA3pulMPtjgH09_QN5al0WNDprG2oF8OxZKY363h_L4FZdV-7NO-OF1PG0uCF9dHcCygq9-lagJH2wIZkic5StzoZ0e80l582pmPkJlPf1XU-JHpHkHeOq3PG-QsualNI-sYX1fVu1qAdQ3K5RlO3JK1vHGL3NXsAOw3SqJMjePAJpRsBD-_fAmJE_ahtYCTNfNgZG_Qb80',
    category: '绘画',
    year: '2024',
    medium: '数字绘画',
    size: '120 x 120 cm',
    description: '一幅充满活力和质感的城市景观数字绘画，展现黄昏时分的城市灯光。',
    likes: 856,
    comments: 42
  },
  {
    id: '3',
    title: '微观脉络',
    artist: '王若男',
    artistId: '3',
    price: '¥45,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVVrAB6cUix1twZtSW3d0zK4IKqJETJ_ZMU7UUe5KD7h1-bhTfBjMHpwlLgLj-2TjOlUIrFi3FkBfwxWedrBoFOGNgSq2nLA_hFD3D2pUyrnX_FTjxvD6lqkks74msvVosZZa6pDt9RlCOMEvn9cEoG8nwJU5V2WLBVzbTK1b0lLt0eG_TlsBG0gi3_-N_2fwR9NkX4JR-gnuUZwJSAIuQrOJGvSa7qDZN0BaQqVYSn1vz2eN9ZqzSNu9idZ6f_wbdKGefXjPGWqU',
    category: '摄影',
    year: '2023',
    medium: '微距摄影',
    size: '60 x 80 cm',
    description: '精美的植物标本微距摄影，展示了每一个细微的细节和纤维。',
    likes: 2400,
    comments: 156
  },
  {
    id: '4',
    title: '空间秩序',
    artist: 'Lee Myung-ho',
    artistId: '4',
    price: '¥78,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiN23pcr9rUIEINMRD3C_JGIDJh3jE0AmovbCXPanvEok7cq_n4bsOElz7ZJkzu2QUpm5ZrkLb-Yfu-ArT43xFRoj43zmVRasvGHDETAGTEbug_dVeRCzeMYxVRY1ad4RKjHMIZOfgRbtU1aGxqzxMJz-zORH-oplm5ETUvcVEj_ZPY2ijuAxNRoazTi3qjAVKw9ohOEdDqEAEZvM4zz3DewJU3G1_n-9_cN98DlAzQctrwAx04gSCllcDAuJWS8MK2s388wDnWUE',
    category: '摄影',
    year: '2022',
    medium: '建筑摄影',
    size: '100 x 80 cm',
    description: '现代博物馆内部的建筑细节摄影，展示了尖锐的几何阴影和浅色石材表面。',
    likes: 1100,
    comments: 67
  }
];

export const inspirationArtworks: Artwork[] = [
  {
    id: '5',
    title: '形式的韵律',
    artist: 'Sarah J. Miller',
    artistId: '5',
    price: '¥56,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtqF4o3-Uh6e_loX5vWZ4K0RWrLacejTfIY9TaoEpTMzhl3tTaB_dCkb9Y7uP8yqENjZE8lTjtcBQjkM2_vdoapryiuymecZI2pBdro7C8s8uuVlYP2mCyk4Tye2Y1sylAAEuaUvcsU5CSeyrS33XplPwyfxL5FtpLRjVhMe0eGlmDEU4qWyueu5OAnaJIfsXDJPnoNEYSJjnpIRSLBqjTPPZ3gh1bs1tAI2ptUB0DcGZnP1cQWj59VikNycHuIzdhbbP1PE9a_CM',
    category: '摄影',
    year: '2024',
    medium: '时尚摄影',
    size: '80 x 120 cm',
    description: '一幅极简主义时尚摄影作品，模特身着雕塑般的白色服装，站在象牙色弧形墙壁前。',
    likes: 241,
    comments: 12
  },
  {
    id: '6',
    title: '溶化的乐章',
    artist: 'Eric Zhou',
    artistId: '6',
    price: '¥89,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmZKlvNe7hbJMzsoxZFer7rMOU5UB1HULWZG8UG--RtJMzBcnmN_1Q5XpaEWKj-Wg3faqw2HkEePaaVNSALjSzlpJ02-eZqif6SKk0s3w8pSbi9K2kHJ0ycZx7suj1HvxNcy-FEg0cyu48gbQyaKIwnahusEnBdEQqQ4mggF28PUSsAv8UhDvcgnyzUsh8eRi5vM7Z7jidnEWO-jCRpaJMPZ6uw_5WjJccQ9ZWsUy19TzuMPhMauO-5augHeb_Mqpv-E6JAFpqMmo',
    category: '插画',
    year: '2023',
    medium: '数字插画',
    size: '100 x 100 cm',
    description: '一幅超现实主义数字插画，展示一架大钢琴在巨大的黑暗图书馆中融化成金色液体。',
    likes: 512,
    comments: 34
  },
  {
    id: '7',
    title: '透明几何',
    artist: 'Object Studio',
    artistId: '7',
    price: '¥34,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1yOtOG5VDO1Zqle_-FZjZ9xG6NtldP0JemA93aLxXL8r8txeVLV9jWp_iqGxfBkscVKn519eAcbbHtT1Sf3rG-AOxWl3VSd7ITX91eVnfIti-dtwBb7gKksBpALUM7g2o-YC9Cj8eu-5Qf4LVKjd7DLNeN8noaaV4OmG63lGGoxWyu4_LaJoMEqcjAzG0PrmfDscRt08tU0xr1WhIw1gqmbL6HKRvxy_UGjBIyjrwRfZ1HnxQ3UT-7q_XPm6VUIqfgrkUz7N9j6E',
    category: '3D设计',
    year: '2024',
    medium: '3D渲染',
    size: '60 x 60 cm',
    description: '一张现代椅子设计的极简3D渲染图，椅子由透明亚克力制成，放置在抛光的浅色木地板上。',
    likes: 189,
    comments: 8
  },
  {
    id: '8',
    title: '触手可及的奢华',
    artist: 'Atelier Gold',
    artistId: '8',
    price: '¥125,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGnZyMrRZRW9-bkAGIb5tLIQxapmPIUXKYmdNAjMmvI_jGmm6_1ielOoOENfSeKtq7YVSWUOtW4_Q4vVmkm4XK9Y_U37tyjhK31dlo29UNSe9keKfR8wg4KfynntC4bQZRG5g5tuc5x78YFAjWGJ0sPBAGOc2ST6KEJkkqN4QDpGLe-wU8KiU9AS8pSWrEkkzHeHa6H4lTlTyarAFlDNO3ecQismkbCdKBzayECsG4shbHDaih4HLEl2XBzjSvFN_ds0mN7ueTUkQ',
    category: '摄影',
    year: '2023',
    medium: '珠宝摄影',
    size: '70 x 90 cm',
    description: '一幅高端珠宝的专业特写摄影，模特佩戴着雕塑般的金色耳环，拥有完美无瑕的肌肤。',
    likes: 762,
    comments: 45
  }
];

export const discoverArtworks: Artwork[] = [
  {
    id: '9',
    title: '宁静的回响',
    artist: 'CHEN WEI',
    artistId: '9',
    price: '¥125,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrARi98l9t2Gy0u5qd8ZvuqvmPvAYc5-p4dmRwKyKYrv2Q34x64lJ4N1HlTiaGVB75_zswgHfje9Lst8ZvIXunAnAc_QBan1ZxwOenHkW7eZB-N9-2Zxqsw1F4plWH-cneJJdlpmiiObNBvx6s4y5rcZa9S-XXUI1sX9sFWQ6M2DdGjaBX6Cpujlvt1J7RG_PCe2jmOdmJA-REtXv5favrBPTMcsxxLxSGQHYhzV7AJduEA8saDIOgicHoXlWxkt8CV9qnCRSNxK0',
    category: '抽象',
    year: '2024',
    medium: '布面油画',
    size: '200 x 150 cm',
    description: '一幅垂直数字绘画，展现了一个宁静的极简建筑空间，柔和的午后阴影在象牙色墙壁上舞动。',
    likes: 2300,
    comments: 189
  },
  {
    id: '10',
    title: '流动的序列 04',
    artist: 'ARTHUR J.',
    artistId: '10',
    price: '¥78,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADZ_QY2u_UPdGk-SEzcbebIF5U8ZhX0bL-tpF4UMOghW8zdHEeJISWcDCQJ2l6Nig-9L5-QA4U7fXa_tu3xpFEc2xe3s1iGs6y9f9J2YTgy-2GlEvvo945ndA57YXPsato3rwjKoy8RB0xc8lBf9g_t4F_DOON1A2labNpY7NwWcDyamTJH2RHFOtujf_bcewrWTaThwgZgic5P3daeBpkiR1pUWAk45-EOPz1GtE29iBYxPuRyl1YdkfeFqLryG6GvBmgQdLn4gY',
    category: '生成艺术',
    year: '2024',
    medium: '生成艺术',
    size: '140 x 175 cm',
    description: '一件现代抽象生成艺术作品，由流动的、重叠的透明平面组成，呈现焦土色、深炭色和柔和的腮红色调。',
    likes: 1567,
    comments: 123
  },
  {
    id: '11',
    title: '暗金沉思',
    artist: 'STUDIO VOID',
    artistId: '11',
    price: '¥98,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA57VNba2-qpR7H_5MsS-ekQnDW0eb2i3IAcAOK_jFxqE_F4OZtqzWneb55Njw72lOHv4tEJx26JhnnDCMoPlMWpzv9SbIFCk3DtpjsRXayQZJuxs4u2YtSjb8En-nMebDq9k9-6-50W0_DcHdptgZmq451WVCe4tNsxz8BGKpa-kSBJMF1QXIQfcF2v3lO0eUZv4LnaK-p0wq7NoKObCojVYn7bWnIc0uppmP57QCISAd9ma1wlEOHQq8ICnAnDnbxrkfIIKWZntw',
    category: '3D雕塑',
    year: '2023',
    medium: '数字雕塑',
    size: '80 x 80 x 100 cm',
    description: '一件高端超现实主义3D渲染作品，展示几何黑曜石雕塑置于金色液体池中。',
    likes: 890,
    comments: 56
  },
  {
    id: '12',
    title: '质感的低语',
    artist: 'ELARA KANE',
    artistId: '12',
    price: '¥65,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Tf6qOgLZcGvWDcY4lB2XJ3-78D3B4DumcLSxKuJddbgAh_wWUSxEUWmRtAjZ1zNtZUuodQ8rrsmCh5Tq9axSkLZ2apw1bO9kZqzpT8luQj8SeU3FASUopwpYMfEnKguDY-GBm7bTJNxBeSia3-1b8ESSvuZHqUPV3vR0IEQbGICdwu6eekFwyx12PnSTngK6FIa6usuizR2zxCY6waamFXYSYQ79IuS9W4LY9YFb26VQmPh15nAKohH1IbYMTVrrqNn_CRXHoXE',
    category: '摄影',
    year: '2024',
    medium: '时尚摄影',
    size: '90 x 120 cm',
    description: '一幅极简黑白时尚摄影作品，具有高端时尚编辑风格，模特身披质感炭色织物。',
    likes: 1456,
    comments: 98
  },
  {
    id: '13',
    title: '浮空的彼岸',
    artist: 'LINDA M.',
    artistId: '13',
    price: '¥112,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyJUa65tcyY2OBdzzaQPrbkI8CngPUx3v3nRwoySB988dP3g_lT906NIp3ChqM9IbjNsKkluI-I9igZzTCScxj34sBwrSKqVxKvL_KMZfmF9DhHTTIEHVj7OVkVSv04yp_nCm83HLfRCy3PnZxQCpN38-eQ49GF7AtOA3XEcKCxaoe1diu37T1VUFG4kjZ5jsHBYpb28sHoNtthyaOfi7F0UERb8CgZ9RCachyyvctXGjXVTTpxW--DNWVJvjDlOq6ZIfiEWTN6gg',
    category: '数字绘画',
    year: '2023',
    medium: '数字绘画',
    size: '120 x 150 cm',
    description: '一幅空灵的数字景观，展示了漂浮的红色土地和白色大理石岛屿，沐浴在柔和的暮色天空下。',
    likes: 1876,
    comments: 145
  },
  {
    id: '14',
    title: '循环的轨迹',
    artist: 'ARCHI LAB',
    artistId: '14',
    price: '¥48,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3qw2bIcx2zu_-JFbdFO0yYqj-CxBt9QAg7pCSQRorrv3nDxRlp49F6vd0LwLnr3vxbDyPyskTE2D6GQcstx_8E13Us7P3Wyi9i30nZ_d_yAfj60TU4B1qdCxTCL5zUzMX3gUTDqhegzs677rhDibbqJ1f-3dk7VVSRV7ZHLqpjuDBgyF_jaKhIz170ey1l3CM937zwLYrnbFPtq874wQKa_ADQU5AuCde8u9HJn3U1SfK4lNkwF3Tr9nRBMMmMoD1v6uhIuQo4Jc',
    category: '摄影',
    year: '2022',
    medium: '建筑摄影',
    size: '100 x 100 cm',
    description: '一张极简建筑细节照片，展示了由暖色木材和白色混凝土制成的螺旋楼梯。',
    likes: 789,
    comments: 34
  }
];

export const featuredArtwork: Artwork = {
  id: 'hero-1',
  title: '流动的永恒',
  artist: '陈若曦 (Chen Ruoxi)',
  artistId: 'hero-artist',
  price: '¥250,000',
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiGJP204Q3_JG7X4IiuYxTB5dSjUN9lQpXpERsywZHmWBQv24n3LTfdV0McTVH5urW4VktPx-NIu3FK5wBWCVlfTM1HB5e3QJ5sr--9g6kZSCw_nfU1P61DH48PqbK-YpRdAszBv3l3dX9ADKqtb0-TFhXwtGExHlM4hS0gAyckzgxuJi738KrB1uWu26-HU77NND-QrhC0PVPSURVL_3iJsCnXSVHSW4dQevXEGPD4DV91dhTTGOdvu0fws250VvZ489NUiCX40Y',
  category: '抽象',
  year: '2024',
  medium: '布面油画与混合材料',
  size: '200 x 150 cm',
  description: '在这幅名为"流动的永恒"的巨幅画作中，艺术家探索了时间与自然力量之间的微妙平衡。通过层层堆叠的颜料和近乎雕塑般的纹理，海浪的瞬间被凝固，展现出一种既狂暴又宁静的双重特质。深邃的蓝色调与温暖的土色相互交织，暗示着海洋的深不可测以及陆地的稳固。这件作品不仅是视觉的震撼，更是一次对人类在广袤自然面前渺小存在的哲学沉思。创作于艺术家旅居冰岛期间，这部作品捕捉到了北欧特有的冷冽光线与壮阔地貌，是其"极地"系列的巅峰之作。',
  likes: 5400,
  comments: 321
};

export const detailArtwork: Artwork = {
  id: 'detail-1',
  title: '无尽的潮汐',
  artist: '林晓东',
  artistId: 'detail-artist',
  price: '¥125,000',
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm8nsrHt3AVU1z5DjwihGJoSstvu6Dc62StPFzM3aTi1yaUeBoHLwKoPtthieCeWuLN9E1GQbFJ_DyJOk0ziuYQOALeETv0SXx5qM_u551x_9sTFIQxFHQ8B6N_WavLdK_YHew7uoyuy9yeiEfhaDX7vwIOOT753YnCLwawEEFqdZ5sqPVIV7vfhzWfCbfwNjq6jANKa6TOORUlIEiQ4EnczaAwJKSZ2gL7iw3vRnOGLZO-mj_xk9SoKaG8mRbJjlIOFoXE0oQsJg',
  category: '抽象',
  year: '2023',
  medium: '布面油画与混合材料',
  size: '200 × 150 cm',
  description: '在这幅名为"无尽的潮汐"的巨幅画作中，艺术家探索了时间与自然力量之间的微妙平衡。通过层层堆叠的颜料和近乎雕塑般的纹理，海浪的瞬间被凝固，展现出一种既狂暴又宁静的双重特质。深邃的蓝色调与温暖的土色相互交织，暗示着海洋的深不可测以及陆地的稳固。这件作品不仅是视觉的震撼，更是一次对人类在广袤自然面前渺小存在的哲学沉思。创作于艺术家旅居冰岛期间，这部作品捕捉到了北欧特有的冷冽光线与壮阔地貌，是其"极地"系列的巅峰之作。',
  likes: 2345,
  comments: 24
};

export const cartItems: CartItem[] = [
  {
    id: 'cart-1',
    title: 'The Silence of Geometry',
    artist: 'Elias Thorne',
    artistId: 'cart-artist-1',
    price: '¥12,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBamtozOMgqlWsGNaQORjaO7ITj0bQOCSg4QyZQjs9ewYlXPMqsRMsK78J7MlHVOhx_ehAJvXALS2vDKTWsyiP9aqfb2Ye41IPY2rxiNQSEJAW9EW6aAozfFA-LGUhxuQU68sTr_EwrgpL0Ue2yAbKygRzdmxrTM1_2ZlF198lUQfie-PIqFI7GIEo7970DXp-_iDC3PKk4E5BcCw8SknbetcJwmz8zb2WeMvCjgJ2jelc6d4lIDpGYyDRrhaCo2EO8GNlGA-R9xRo',
    category: 'Digital Canvas',
    year: '2024',
    medium: '数字艺术',
    size: '60 x 80 cm',
    description: '一件引人注目的数字装置艺术作品，展示发光的生成几何形状悬浮在巨大的极简画廊空间中。',
    likes: 876,
    comments: 45,
    quantity: 1
  },
  {
    id: 'cart-2',
    title: 'Whispers in Sand',
    artist: 'Maya Lin',
    artistId: 'cart-artist-2',
    price: '¥4,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFGNUDg9_uE35EnkJJDd4CbJCWE709vHftPxpnVd4BRxIrKJu8jCCCEzurXjb_qd3xDR7HDX1YhiYOiGtSpA1kIsCzI9Y0Xt7auaFP-BEeqDCDsL9nKOuiHZyK7oWWyrGhHh26wqmwsKteAcFSpDF1_I7yVV5L8ctq5iPQSKg1MmmyvlahpZRKYZ_nHVfh0F1MnAl48sx49yhnt5K6Q0OhkUVibODCt0UpSC_1bMNU8v2W6aNk07a76s_6DBG5-Jhir_7QlkjQYaM',
    category: 'Archival Print',
    year: '2023',
    medium: '摄影',
    size: '50 x 60 cm',
    description: '一幅宁静的极简摄影作品，捕捉清晨光线中风沙吹拂的沙丘纹理。',
    likes: 543,
    comments: 23,
    quantity: 1
  }
];

export const favoriteArtworks: Artwork[] = [
  {
    id: 'fav-1',
    title: 'Silent Echoes',
    artist: 'Chen Wei',
    artistId: 'fav-artist-1',
    price: '¥89,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT5-hDHPHWrSOt_60njVzE3paxXPYoyrL9MpRxWrcRA84BVX_qu2m611-jG0QoU0jwCxafYnaDWVmUGwpluqLQeeT4kyasQWWsxZpt6yrINcr9WHEqXf7Kl0y0zPSgNIRCwOIkczk3ZnoH4PQDkCFmkKQom9wIGojCpfyWeSdd5rnnKlZ79F5zWozVx5ERHy-36EpTG2hgj4gNiNK0S5C61zJt_Gm2-sawYgEoQVRz_EF4Ag2EiZ-VsP-IQGivuvgavk9f4pLJGWc',
    category: 'Abstract',
    year: '2023',
    medium: 'Oil',
    size: '120 x 150 cm',
    description: '一幅引人注目的极简抽象画作，展示暖色赤陶、柔和象牙色和深炭色的大胆几何块。',
    likes: 2341,
    comments: 156
  },
  {
    id: 'fav-2',
    title: 'Brutalist Light',
    artist: 'Sarah Jenkins',
    artistId: 'fav-artist-2',
    price: '¥67,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFE5h1aggIbMB0kUynofsBOrD083-kCxeMp8H9CJpNcVvUohtwLkJsCMaFNMWKpfCDfz-KOHX445_xfWbtDTCVcl3F1enyqSAjIh2csM_JJX3KmSmMHOt3XJXjEKLFVi6fkGtMeOgZNUIU38knpYxtJyJ_9M2qZTBUhLMOWJJha-myiGQ-D_P8V538AIEEuW_Pd2cfxh9rdaeJVU1_MhrmdYBIyLfAqAL-GZsR7NeeW9gIoS0SegRwR9BlyjeOp490duUPh-Cvxmo',
    category: 'Photography',
    year: '2021',
    medium: 'Photography',
    size: '100 x 75 cm',
    description: '一幅宁静的黑白艺术摄影作品，展示极简建筑室内。强烈的光束穿过光滑的混凝土墙壁。',
    likes: 1876,
    comments: 98
  },
  {
    id: 'fav-3',
    title: 'Folded Earth',
    artist: 'Elena Rossi',
    artistId: 'fav-artist-3',
    price: '¥54,000',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPu7QFAoyuC7HHRZ5lxanMqWK_1XZ7k2KfV7qxonIyum-oueUEIMjHJmp75ITCdRQoEqv_VTcu2A6mjCpCzldt6iuB-bXMwQR_0LC6awQTA-jpv0lwKnhODQIL8Ul3YzSjvoPKHsVBqfsLcjqYMj3EEmiAJ7as79W5cl2AXJHaI4ywN6Qo8Iw6ANDYkPFGnRxyPdWsogw20hPhfjjquy1fvZ3WRT5lRVH7OkIzJ5_BOevLoYKSHAC1-c0phBP8laSnpr3rrJFzi6Q',
    category: 'Sculpture',
    year: '2024',
    medium: 'Ceramic',
    size: '40 x 30 x 25 cm',
    description: '一件精致的极简陶瓷雕塑，具有有机的流动形态，让人联想到折叠的纸张或光滑的河石。',
    likes: 1234,
    comments: 67
  }
];
