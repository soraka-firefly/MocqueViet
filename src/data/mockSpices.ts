import {
  CertificationItem,
  FactoryStep,
  HarvestCalendarItem,
  SourcingRegion,
  SpiceProduct,
} from '../types/spice';

export const STITCH_IMAGES = {
  heroCinnamonHarvest:
    'https://lh3.googleusercontent.com/aida/ALJJyrDh8ZPN7YDrFhlV4fI2KPvqUXWKhXx2n-E5hrVFq4hQP0_EC9tFCqWeQ4tCcF45HyhBYjKcHRhv2q2cobNQmM4sO3XB9cBjrTqkBcNHZN0EmgOwIB8yYEP7Vc1ijDtQspxxw6Ifvnu1g0Ln9fEwtcUtwLV1ZV2rBVrHAfmwN5edqFZmupy3i2I6U6Te-GkRABMGnnwMVvdPQVSHDZzC13UuEKIWnZRkv4C4JQV9PtqzAWYhKDbkLy2n4JiUp7HZVA',
  cinnamonSticks:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYHPP19vngIj_9wy8Jz_5LWgmgWEIXDAz4D2Hn6dcKY9byz7gOdIkqLC18dzRYauedtNkGlyUpr8vKjijiJBcOpXbxpzDHxx-Vx6JUPMAHKhnJoavXOllrjKXEG_jfoOF02QdkgYuzPISFSwB8kwCHNk3rgC8ClvmSuS3kLiCYA_9ltJCKcDmxy8BBpmzYvQ1VCA4T54Gw8SA_R9AHj6oM92Pnl6ub4zocdky672fJ_Iy3aQZfQLw9-RxGo8VJCiaJ',
  chusePepperTerrace:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzyzgGrp38BQ1iSc6bEXsiNA2HGuVNg0JP8GTUbWzrs5EjrdMxaLEs-BiwsuG7Rp5R6DZTF3XGzYVpp7gpJ85VKOT6QqhC7_7RdhVXHuaQkDmp9HI1K-EpcaibxwSwWYgwH8w2IoBq_-KNg2S5dJzJ7W0Y4TJesvuMXDgHof5bd-lPjN4lt3aMQeWqqI1m-jpBfdgeeg6-vValJqM28KpBqIp4KFl50i4uNVDiLugjJRg3HiZC66juN78',
  chuseBlackPepper:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQM230nIl8NoymDGS7mqX7WMr6bSlL-ZJXkdpFdrUmS1xJ81g6WfyodwSZmxaJp0SNv2cG8j_B2jlVuVRSaqQMYrkQdNrOHjMfWAwAb5y1jqics7NwEBEPET_ACXuSPPDXAD_xH5tZG5LbF5nCA7xjlQV3DD6SK1-1Vkoic2Moeg_3G51s8IRPyTjKmyuWb8IrovTM8TE5gDra3AQ3Engh9AFBb6pQwDyMHsWXD7MkOU64TVXBXOujD8tqvQ',
  starAnise:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQw85TIeB8hUkoSd7ARMx_vtj8v9NXHwx9gLU6Ox9ef6yjC1JBd8Eab4fNqqniNjqsr4dQJrO6E_40qMqja-FmDQjfP7U1kXQgmGIbjqYGK9_i0uBE30VM_t6v_My63Mf0Em3KzGwnSkF7P5HbTfB0JjgH2SkR2CPST53DAf2V3PDfkjEZLB_uyz0_ezOkNwiQfOCodEWWBo1s9vMP1yL0Benwf8BmSMbD35UlLmFh8BIKIqpVpWnAHRfN',
  cinnamonPowder:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzuqy7lmLh0qm7kou4JpeoIn9sg9v6BNZ1I9arJ44G2MMLP41pNn_-n_76OO10tDzJOsa_BhhPA-7e9AI8O_PcfT57xs1pUE3Mn3qJ2u7d7NCFIz7UmeiO3zZ_FwWOeBIr-5DXrvKOKg4k1PPLCW0nOlAXxoj7H0WcjKue-37YJmFT6xloc_FaCuYX8KcDkSIxO0uxNzOsFCe0isuPJekcBIKfXmCnVttzffDumLCK54gCL8rxllnnsYx4y-baGK9X',
  whitePepper:
    'https://lh3.googleusercontent.com/aida/ALJJyrDgEH0iEgm_voMQnbDW3jSE_HCI0nTXZ6xinKcl_JkoM-JFGBHqqaD984v3-5XNJAmTMTE-vPq8LRAGdtXXJgFG9ITYxxsvVmoSCArUvKvXixJdEsskB-J0WbBJK06_o2Zty_3UwoCh3uNoCMx2KexbEuiQ3HOrqk2pXnUBjb_nl4eMjlPHZ4l4Ks4h1yEjAoVMWqazfghb_vZQnctQpYbCjus4kYRUCSg95SoSFv33nQbVI6eB3RKYpYjmVOFz',
  factoryProcessingLine:
    'https://lh3.googleusercontent.com/aida/ALJJyrCaZw5a1H7pysDhaPfnVRW5Yomz1yHBrtcqKKJKspJ-22Mlwli7L_cDXnbSBPH4w8mbd6aDDOb5RTj_-xoXQyec7NHzSjNvrKGxjKhaVk3Spv8Zyzkr0-tgqVUlATEqLlXJ6AfETco4av_F3XdvCG7maJPjOI5TQGLDIzHHTz2vqINg8WMykR9IE8RgfsWbW7ImRSdGIXsd_5RlzbGXUPkndA03wPEXuLOEyzforIR4tdXoxD7H7UonDW5zI0cWMjEp',
  factoryQcLab:
    'https://lh3.googleusercontent.com/aida/ALJJyrBC1PpTlbAYheyq81XnF0gsCdSaNM019Esluz-v_9YWvNtPhF7KRLTXFeu4j6Ey2bFALT5EnDip3Htiwtu5pTocyGmb6lYs_TX7sNm8fBshWEM23ofIqaXsBJQseadc60p4AUBKz_Os7_SB7MLNGcl2mPfhgQFbeTW3a5cNrRTEJ7LlywcZwV2APnuO0MrZ08-c317SwJPNMg6Hmhbu9qtu3dD0RZoTNRTykIPozucyvocHioCytSsI',
  sourcingYenBaiHills:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzlP6zsMNZ00l02a82h5o4F__RCgAWaC3qQ5Imlpiy8uQK3jWtIbwPzA1LSlYh7bLlZNLV8NzaJfSbuERhu3aQ83jdZhe71nuuA482C1E96W8g01u8oPs-BpehnsM7eBptg0QipZgVnASwAjkU9W2tS8Sbjll5wWmh7EoQWRJ9oaHxDb7E2L_0C81_nYnV2o-_LHFIjefDpLPljqSadBjAEoK-1qfxWs6rCWyNt0-XTX9-WoRz1HmDjbfsaU8K',
};

export const PRODUCTS: SpiceProduct[] = [
  {
    id: 'cigar-cassia',
    slug: 'que-ong-dieu-cigar',
    category: 'cassia',
    categoryLabel: 'Quế Cassia',
    name: 'Quế Ống Điếu Hữu cơ (Organic Cigar Cinnamon)',
    shortName: 'Quế Ống Điếu (Cigar)',
    englishName: 'Organic Cigar Cassia Cinnamon',
    hsCode: '0906.11.00',
    moq: '5 Tấn (MT)',
    moqShort: 'MOQ: 5 MT',
    origin: 'Văn Yên, Yên Bái',
    certifications: ['USDA & EU Organic', 'ISO 22000:2018'],
    shortSubtitle: 'Chiều dài 8–10cm / 15cm · Cạo vỏ sạch',
    summary:
      'Sản phẩm chủ lực dành cho nhà nhập khẩu gia vị cao cấp và hệ thống phân phối thực phẩm hữu cơ. Vỏ quế được cạo sạch lớp ngoài, cuộn tròn tự nhiên, tiệt trùng hơi nước và kiểm soát dư lượng Coumarin đạt chuẩn EU.',
    essentialOilLabel: 'Tinh dầu',
    essentialOilValue: '≥ 4.0%',
    essentialOilPercent: 85,
    essentialOilComparison: 'Cao hơn 20% so với quế thông thường (4.2% mẫu lab)',
    moistureValue: '≤ 13.5%',
    moistureLabValue: '12.4%',
    moisturePercent: 58,
    moistureComparison: 'An toàn vận chuyển đường biển dài ngày',
    leadTime: '14–21 ngày',
    port: 'FOB Hải Phòng',
    fcl20ft: '6.5 – 7.0 Tấn',
    fcl40hc: '15.5 – 16.5 Tấn',
    imageUrl: STITCH_IMAGES.cinnamonSticks,
    imageAlt: 'Quế Ống Điếu Cigar Cinnamon hữu cơ Văn Yên, Yên Bái',
    gallery: [
      {
        url: STITCH_IMAGES.cinnamonSticks,
        alt: 'Quế Ống Điếu Hữu cơ Yên Bái loại A',
        caption: 'Cận cảnh quế ống cuộn tròn tự nhiên',
      },
      {
        url: STITCH_IMAGES.heroCinnamonHarvest,
        alt: 'Phơi quế tự nhiên trên nong tre tại Văn Yên',
        caption: 'Phơi nắng tự nhiên vùng núi Văn Yên',
      },
      {
        url: STITCH_IMAGES.factoryQcLab,
        alt: 'Kiểm nghiệm tinh dầu tại phòng Lab ISO 17025',
        caption: 'Phân tích hàm lượng tinh dầu & độ ẩm',
      },
    ],
    specs: [
      {
        criterion: 'Chiều dài ống (Length)',
        value: '8 cm – 10 cm / 15 cm – 20 cm',
        standard: 'Tùy chọn Buyer',
      },
      {
        criterion: 'Độ dày vỏ (Thickness)',
        value: '1.2 mm – 2.2 mm',
        standard: 'Grade A',
      },
      {
        criterion: 'Tạp chất (Admixture)',
        value: '≤ 0.5%',
        standard: 'ISO 927',
        highlight: true,
      },
      {
        criterion: 'Tỷ lệ cuộn (Roll Rate)',
        value: '≥ 95% cuộn tròn đều',
        standard: 'Kiểm định thủ công',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'Tiệt trùng hơi nước',
        highlight: true,
      },
      {
        criterion: 'Dư lượng thuốc BVTV & Aflatoxin',
        value: 'Đạt chuẩn EU & FDA',
        standard: 'CoA Eurofins / SGS',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Thùng Carton 5 lớp (10kg / 20kg Net)',
        description:
          'Lót túi PE hút ẩm bên trong, phù hợp nhập khẩu phân phối hoặc OEM.',
        icon: 'package',
      },
      {
        title: 'Bao PP / Giấy Kraft (25kg Net)',
        description:
          'Tối ưu tải trọng cho nhà máy chế biến và công nghiệp thực phẩm.',
        icon: 'bag',
      },
    ],
    rfqLabel: 'Quế Ống Điếu (Cigar Cassia - HS 0906.11.00)',
  },
  {
    id: 'split-cassia',
    slug: 'que-che-vun-split',
    category: 'cassia',
    categoryLabel: 'Quế Cassia',
    name: 'Quế Chẻ & Vụn Hữu cơ (Split & Broken Cassia)',
    shortName: 'Quế Chẻ & Vụn (Split)',
    englishName: 'Organic Split & Broken Cassia',
    hsCode: '0906.19.00',
    moq: '10 Tấn (MT)',
    moqShort: 'MOQ: 10 MT',
    origin: 'Văn Yên & Trấn Yên, Yên Bái',
    certifications: ['USDA & EU Organic', 'ISO 22000:2018'],
    shortSubtitle: 'Chuyên dùng cho nhà máy chiết xuất tinh dầu & bột',
    summary:
      'Quế chẻ và quế vụn sạch vỏ, cắt khúc theo kích thước yêu cầu từ cây quế 10–15 năm tuổi. Tối ưu chi phí nguyên liệu đầu vào cho các nhà máy nghiền bột, chiết xuất tinh dầu và phối trộn gia vị công nghiệp.',
    essentialOilLabel: 'Tinh dầu',
    essentialOilValue: '≥ 3.5%',
    essentialOilPercent: 78,
    essentialOilComparison: 'Đạt 3.7% – 4.0% đối với lô quế chẻ cạo vỏ',
    moistureValue: '≤ 13.5%',
    moistureLabValue: '12.6%',
    moisturePercent: 60,
    moistureComparison: 'Sấy tuần hoàn 45–50°C bảo toàn mùi thơm',
    leadTime: '12–18 ngày',
    port: 'FOB Hải Phòng',
    fcl20ft: '10.0 – 12.0 Tấn',
    fcl40hc: '22.0 – 24.0 Tấn',
    imageUrl: STITCH_IMAGES.heroCinnamonHarvest,
    imageAlt: 'Quế Chẻ Hữu cơ Split Cinnamon phơi trên nong tre',
    gallery: [
      {
        url: STITCH_IMAGES.heroCinnamonHarvest,
        alt: 'Quế chẻ hữu cơ phơi nắng tự nhiên tại Yên Bái',
        caption: 'Thu hoạch và sơ chế quế chẻ Văn Yên',
      },
      {
        url: STITCH_IMAGES.cinnamonSticks,
        alt: 'Vỏ quế khô nguyên chất đạt chuẩn xuất khẩu',
        caption: 'Chất lượng vỏ quế đồng đều, ít tạp chất',
      },
      {
        url: STITCH_IMAGES.factoryProcessingLine,
        alt: 'Dây chuyền tách màu và đóng bao xuất khẩu',
        caption: 'Tách màu Laser & dò kim loại trước khi đóng kiện',
      },
    ],
    specs: [
      {
        criterion: 'Kích thước mảnh (Size)',
        value: '30–40 cm (Split) / 2–5 cm (Broken)',
        standard: 'Ép kiện 25kg / 50kg',
      },
      {
        criterion: 'Độ dày vỏ (Thickness)',
        value: '1.5 mm – 3.0 mm',
        standard: 'Cây 10–15 năm tuổi',
      },
      {
        criterion: 'Tạp chất (Admixture)',
        value: '≤ 0.5%',
        standard: 'ISO 927',
        highlight: true,
      },
      {
        criterion: 'Hàm lượng Cinnamaldehyde',
        value: '≥ 75% trong tinh dầu',
        standard: 'GC-MS Lab Test',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'Tiệt trùng hơi nước',
        highlight: true,
      },
      {
        criterion: 'Kim loại nặng & Aflatoxin',
        value: 'Đạt chuẩn EC 1881/2006',
        standard: 'CoA Eurofins / SGS',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Ép kiện bao PP / Đay (25kg / 50kg Net)',
        description:
          'Ép thủy lực mật độ cao giúp tối ưu 24 tấn trên container 40ft HC.',
        icon: 'bag',
      },
      {
        title: 'Thùng Carton 20kg Net',
        description:
          'Lót PE chống ẩm cho đơn hàng quế vụn đã tiệt trùng hơi nước.',
        icon: 'package',
      },
    ],
    rfqLabel: 'Quế Chẻ / Quế Vụn (Split Cassia - HS 0906.19.00)',
  },
  {
    id: 'black-pepper-550',
    slug: 'ho-tieu-den-550',
    category: 'pepper',
    categoryLabel: 'Hồ tiêu',
    name: 'Hồ tiêu Đen 550g/L Tiệt trùng Hơi nước',
    shortName: 'Hồ tiêu Đen 550g/L',
    englishName: 'Organic Black Pepper 550g/L Steam Sterilized',
    hsCode: '0904.11.20',
    moq: '15 Tấn (MT)',
    moqShort: 'MOQ: 15 MT',
    origin: 'Chư Sê, Gia Lai',
    certifications: ['USDA & EU Organic', 'ASTA Clean Spice'],
    shortSubtitle: 'Tiệt trùng hơi nước · Chuẩn ASTA Châu Âu',
    summary:
      'Canh tác trên vùng đất đỏ bazan Chư Sê theo mô hình trụ sống sinh thái. Hạt tiêu được sàng phân ly trọng lượng, tách màu Laser và tiệt trùng hơi nước đạt chuẩn ASTA Hoa Kỳ & quy định dư lượng khắt khe của EU.',
    essentialOilLabel: 'Piperine / Tinh dầu',
    essentialOilValue: '≥ 2.2%',
    essentialOilPercent: 74,
    essentialOilComparison: 'Hàm lượng Piperine đạt 4.8% – 5.2% đặc trưng Tây Nguyên',
    moistureValue: '≤ 12.5%',
    moistureLabValue: '11.8%',
    moisturePercent: 54,
    moistureComparison: 'Đảm bảo không phát sinh nấm mốc trong container',
    leadTime: '10–15 ngày',
    port: 'FOB Cát Lái (TP.HCM)',
    fcl20ft: '14.5 – 15.0 Tấn',
    fcl40hc: '26.0 – 27.0 Tấn',
    imageUrl: STITCH_IMAGES.chuseBlackPepper,
    imageAlt: 'Hồ tiêu đen hữu cơ 550g/L Chư Sê Gia Lai',
    gallery: [
      {
        url: STITCH_IMAGES.chuseBlackPepper,
        alt: 'Hồ tiêu đen hữu cơ 550g/L chuẩn ASTA',
        caption: 'Hạt tiêu đen chắc mẩy 550g/L – 600g/L',
      },
      {
        url: STITCH_IMAGES.chusePepperTerrace,
        alt: 'Vùng trồng hồ tiêu trên đất đỏ bazan Chư Sê',
        caption: 'Vùng nguyên liệu trụ sống tại Chư Sê',
      },
      {
        url: STITCH_IMAGES.factoryProcessingLine,
        alt: 'Hệ thống tiệt trùng hơi nước và đóng bao Kraft',
        caption: 'Tiệt trùng hơi nước chuẩn vi sinh EU',
      },
    ],
    specs: [
      {
        criterion: 'Tỷ trọng hạt (Bulk Density)',
        value: '550 g/L – 600 g/L (FAQ / ASTA)',
        standard: 'ASTA Method',
      },
      {
        criterion: 'Hạt lép / nhẹ (Light Berries)',
        value: '≤ 2.0%',
        standard: 'Chuẩn ASTA',
      },
      {
        criterion: 'Tạp chất (Foreign Matter)',
        value: '≤ 0.2%',
        standard: 'Tách màu Laser',
        highlight: true,
      },
      {
        criterion: 'Hàm lượng Piperine',
        value: '≥ 4.8%',
        standard: 'HPLC / ISO 5564',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'Steam Sterilized',
        highlight: true,
      },
      {
        criterion: 'Dư lượng BVTV & Anthraquinone',
        value: 'Không phát hiện (LOD < 0.01 ppm)',
        standard: 'CoA Eurofins EU',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Bao Giấy Kraft nhiều lớp (25kg Net)',
        description:
          'Lót PE chống ẩm, may miệng kín chống côn trùng khi vận chuyển biển.',
        icon: 'bag',
      },
      {
        title: 'Bao PP / Bao Jumbo 500kg – 1.000kg',
        description:
          'Tối ưu bốc xếp bằng xe nâng cho các nhà máy chế biến gia vị lớn.',
        icon: 'package',
      },
    ],
    rfqLabel: 'Hồ tiêu Đen 550g/L Steam (HS 0904.11.20)',
  },
  {
    id: 'star-anise',
    slug: 'hoa-hoi-8-canh',
    category: 'anise_powder',
    categoryLabel: 'Hoa Hồi & Bột',
    name: 'Hoa Hồi 8 cánh Hữu cơ (Organic Star Anise)',
    shortName: 'Hoa Hồi 8 cánh (Anise)',
    englishName: 'Organic Whole Star Anise',
    hsCode: '0909.61.00',
    moq: '5 Tấn (MT)',
    moqShort: 'MOQ: 5 MT',
    origin: 'Văn Quan, Lạng Sơn',
    certifications: ['USDA & EU Organic', 'ISO 22000:2018'],
    shortSubtitle: 'Vụ Thu – Đông · Tỷ lệ vỡ ≤ 3%',
    summary:
      'Thu hái thủ công từ các rừng hồi cổ thụ trên 25 năm tuổi tại Văn Quan, Lạng Sơn. Quả hồi 8 cánh đều đặn, màu nâu cánh gián tự nhiên, giữ trọn hàm lượng tinh dầu Anethole trên 8.0%.',
    essentialOilLabel: 'Tinh dầu Anethole',
    essentialOilValue: '≥ 8.0%',
    essentialOilPercent: 90,
    essentialOilComparison: 'Mẫu kiểm nghiệm vụ Thu đạt 8.5% tinh dầu tự nhiên',
    moistureValue: '≤ 13.0%',
    moistureLabValue: '12.2%',
    moisturePercent: 56,
    moistureComparison: 'Sấy nhẹ giữ nguyên cánh hoa không giòn gãy',
    leadTime: '14–21 ngày',
    port: 'FOB Hải Phòng',
    fcl20ft: '5.5 – 6.0 Tấn',
    fcl40hc: '13.0 – 14.0 Tấn',
    imageUrl: STITCH_IMAGES.starAnise,
    imageAlt: 'Hoa Hồi 8 cánh Lạng Sơn sấy khô đạt chuẩn xuất khẩu',
    gallery: [
      {
        url: STITCH_IMAGES.starAnise,
        alt: 'Hoa hồi 8 cánh Văn Quan màu cánh gián tự nhiên',
        caption: 'Hồi vụ Thu – Đông 8 cánh nguyên vẹn',
      },
      {
        url: STITCH_IMAGES.factoryQcLab,
        alt: 'Kiểm định hàm lượng tinh dầu Anethole',
        caption: 'Kiểm nghiệm tinh dầu Anethole ≥ 8.0%',
      },
      {
        url: STITCH_IMAGES.sourcingYenBaiHills,
        alt: 'Vùng rừng hồi và gia vị hữu cơ miền núi phía Bắc',
        caption: 'Rừng hồi bản địa trên 25 năm tuổi',
      },
    ],
    specs: [
      {
        criterion: 'Đường kính hoa (Flower Size)',
        value: '≥ 2.5 cm (80%+ nguyên 8 cánh)',
        standard: 'Vụ Thu – Đông',
      },
      {
        criterion: 'Tỷ lệ vỡ (Broken Rate)',
        value: '≤ 3.0% – 5.0%',
        standard: 'Đóng thùng Carton',
      },
      {
        criterion: 'Tạp chất & Cuống (Stem & Admixture)',
        value: '≤ 1.0%',
        standard: 'Sàng lọc thủ công',
        highlight: true,
      },
      {
        criterion: 'Hàm lượng Anethole',
        value: '≥ 85% trong tinh dầu',
        standard: 'ISO 11016',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'ISO 22000:2018',
        highlight: true,
      },
      {
        criterion: 'Lưu huỳnh (SO2)',
        value: 'Không sử dụng (Sulphur-free)',
        standard: 'EU Organic',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Thùng Carton 5 lớp (10kg Net)',
        description:
          'Chống va đập bảo vệ cánh hoa hồi nguyên vẹn cho kênh bán lẻ & gia vị cao cấp.',
        icon: 'package',
      },
      {
        title: 'Bao PP / Carton 20kg Net',
        description:
          'Phù hợp cho nhà máy sản xuất trà thảo mộc, ngũ vị hương và chiết xuất dược liệu.',
        icon: 'bag',
      },
    ],
    rfqLabel: 'Hoa Hồi 8 cánh (Star Anise - HS 0909.61.00)',
  },
  {
    id: 'cinnamon-powder',
    slug: 'bot-que-huu-co',
    category: 'anise_powder',
    categoryLabel: 'Hoa Hồi & Bột',
    name: 'Bột Quế Hữu cơ Nghiền lạnh (Organic Cassia Powder)',
    shortName: 'Bột Quế Hữu cơ',
    englishName: 'Organic Cold-Milled Cassia Powder',
    hsCode: '0906.20.00',
    moq: '5 Tấn (MT)',
    moqShort: 'MOQ: 5 MT',
    origin: 'KCN Nam Yên Bái',
    certifications: ['USDA & EU Organic', 'FDA & Halal'],
    shortSubtitle: 'Nghiền lạnh 60–80 Mesh · Bao Kraft 25kg',
    summary:
      'Sản xuất từ vỏ quế sạch Văn Yên đã qua tiệt trùng hơi nước, nghiền lạnh bằng công nghệ giữ nhiệt độ dưới 35°C giúp bảo toàn tinh dầu bay hơi, màu nâu đỏ đồng nhất và độ mịn chuẩn 60–80 Mesh.',
    essentialOilLabel: 'Tinh dầu',
    essentialOilValue: '≥ 3.2%',
    essentialOilPercent: 72,
    essentialOilComparison: 'Công nghệ nghiền lạnh hạn chế thất thoát tinh dầu',
    moistureValue: '≤ 11.5%',
    moistureLabValue: '10.6%',
    moisturePercent: 48,
    moistureComparison: 'Độ ẩm thấp chống vón cục trong kho lạnh',
    leadTime: '14–18 ngày',
    port: 'FOB Hải Phòng',
    fcl20ft: '14.0 – 15.0 Tấn',
    fcl40hc: '25.0 – 26.0 Tấn',
    imageUrl: STITCH_IMAGES.cinnamonPowder,
    imageAlt: 'Bột Quế Hữu cơ Nghiền mịn 60-80 Mesh',
    gallery: [
      {
        url: STITCH_IMAGES.cinnamonPowder,
        alt: 'Bột quế hữu cơ mịn 60-80 Mesh',
        caption: 'Bột quế nghiền lạnh màu nâu ấm tự nhiên',
      },
      {
        url: STITCH_IMAGES.factoryProcessingLine,
        alt: 'Dây chuyền tiệt trùng và nghiền khép kín',
        caption: 'Nghiền thép không gỉ chuẩn thực phẩm',
      },
      {
        url: STITCH_IMAGES.factoryQcLab,
        alt: 'Kiểm định độ mịn Mesh và vi sinh',
        caption: 'Kiểm tra độ mịn, tro tổng và vi sinh',
      },
    ],
    specs: [
      {
        criterion: 'Độ mịn hạt (Mesh Size)',
        value: '60 Mesh / 80 Mesh (98% qua rây)',
        standard: 'Tùy chọn OEM',
      },
      {
        criterion: 'Tro tổng (Total Ash)',
        value: '≤ 4.0%',
        standard: 'ISO 928',
      },
      {
        criterion: 'Tro không tan trong acid',
        value: '≤ 1.0%',
        standard: 'ISO 930',
        highlight: true,
      },
      {
        criterion: 'Dò kim loại (Metal Detector)',
        value: 'Fe ≤ 1.5mm · SUS ≤ 2.0mm',
        standard: '100% kiểm tra',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'Steam Sterilized',
        highlight: true,
      },
      {
        criterion: 'Chất phụ gia & Chống vón',
        value: 'Không (100% nguyên chất)',
        standard: 'USDA / EU Organic',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Bao Giấy Kraft 3 lớp lót nhôm/PE (25kg Net)',
        description:
          'Ngăn ẩm và ngăn thất thoát hương thơm tinh dầu trong suốt 24 tháng bảo quản.',
        icon: 'bag',
      },
      {
        title: 'Thùng Carton 20kg hoặc Đóng gói OEM',
        description:
          'Hỗ trợ đóng túi zipper / hũ gia vị nhãn riêng cho nhà phân phối.',
        icon: 'package',
      },
    ],
    rfqLabel: 'Bột Quế Hữu cơ 60-80 Mesh (HS 0906.20.00)',
  },
  {
    id: 'white-pepper-630',
    slug: 'ho-tieu-trang-630',
    category: 'pepper',
    categoryLabel: 'Hồ tiêu',
    name: 'Hồ tiêu Trắng 630g/L (Organic White Pepper)',
    shortName: 'Hồ tiêu Trắng 630g/L',
    englishName: 'Organic White Pepper 630g/L',
    hsCode: '0904.11.10',
    moq: '10 Tấn (MT)',
    moqShort: 'MOQ: 10 MT',
    origin: 'Chư Sê, Gia Lai',
    certifications: ['USDA & EU Organic', 'ISO 22000:2018'],
    shortSubtitle: 'Ngâm ủ enzym sạch · Sấy kín đạt chuẩn EU',
    summary:
      'Chế biến từ hạt tiêu chín đỏ chọn lọc tại Chư Sê, bóc vỏ bằng công nghệ ngâm ủ nước sạch tuần hoàn và sấy kín không hóa chất tẩy trắng. Hạt màu trắng ngà tự nhiên, hương thơm dịu không mùi hôi lên men.',
    essentialOilLabel: 'Tinh dầu',
    essentialOilValue: '≥ 2.0%',
    essentialOilPercent: 68,
    essentialOilComparison: 'Vị cay ấm thanh, không mùi ẩm mốc nhờ sấy kín',
    moistureValue: '≤ 12.0%',
    moistureLabValue: '11.4%',
    moisturePercent: 52,
    moistureComparison: 'Đạt chuẩn xuất khẩu EU, Nhật Bản và Hàn Quốc',
    leadTime: '14–18 ngày',
    port: 'FOB Cát Lái (TP.HCM)',
    fcl20ft: '15.0 – 16.0 Tấn',
    fcl40hc: '26.5 – 27.5 Tấn',
    imageUrl: STITCH_IMAGES.whitePepper,
    imageAlt: 'Hồ tiêu Trắng 630g/L sạch chuẩn EU',
    gallery: [
      {
        url: STITCH_IMAGES.whitePepper,
        alt: 'Hồ tiêu trắng 630g/L màu trắng ngà tự nhiên',
        caption: 'Hạt tiêu sọ trắng đều màu, không hóa chất tẩy',
      },
      {
        url: STITCH_IMAGES.chusePepperTerrace,
        alt: 'Thu hoạch tiêu chín đỏ tại Gia Lai',
        caption: 'Chọn lọc từ trái tiêu chín đỏ Chư Sê',
      },
      {
        url: STITCH_IMAGES.factoryQcLab,
        alt: 'Kiểm định vi sinh và tỷ trọng tại phòng Lab',
        caption: 'Đo tỷ trọng 630g/L & kiểm tra vi sinh',
      },
    ],
    specs: [
      {
        criterion: 'Tỷ trọng hạt (Bulk Density)',
        value: '≥ 630 g/L',
        standard: 'ASTA / IPC',
      },
      {
        criterion: 'Hạt đen / còn vỏ (Black Berries)',
        value: '≤ 1.0%',
        standard: 'Tách màu quang học',
      },
      {
        criterion: 'Tạp chất (Foreign Matter)',
        value: '≤ 0.2%',
        standard: 'ISO 959-2',
        highlight: true,
      },
      {
        criterion: 'Chất tẩy trắng (Hydrogen Peroxide)',
        value: 'Không sử dụng',
        standard: 'EU Organic',
      },
      {
        criterion: 'Vi sinh (Salmonella / E.Coli)',
        value: 'Âm tính / 25g',
        standard: 'Steam Sterilized',
        highlight: true,
      },
      {
        criterion: 'Ochratoxin A & Aflatoxin',
        value: 'Đạt chuẩn EU Regulation',
        standard: 'CoA Eurofins',
        highlight: true,
      },
    ],
    packaging: [
      {
        title: 'Bao Giấy Kraft 25kg Net có lớp lót PE',
        description:
          'Giữ màu trắng ngà tự nhiên và tránh hấp thụ ẩm từ môi trường biển.',
        icon: 'bag',
      },
      {
        title: 'Bao PP dệt đôi 50kg Net',
        description:
          'Đáp ứng đơn hàng công nghiệp số lượng lớn theo container 20ft/40ft.',
        icon: 'package',
      },
    ],
    rfqLabel: 'Hồ tiêu Trắng 630g/L (HS 0904.11.10)',
  },
];

export const HOME_SOURCING_CARDS: SourcingRegion[] = [
  {
    id: 'van-yen',
    regionIndex: 'Vùng 1 · Yên Bái (Văn Yên)',
    title: 'Quế Rừng Văn Yên',
    location: 'Thủ phủ Quế Rừng',
    hsCode: 'HS 0906.11.00 · YÊN BÁI',
    description:
      'Cây quế 12–15 năm tuổi cho lớp vỏ dày, vị ngọt cay nồng và hàm lượng tinh dầu Cinnamaldehyde vượt trội trên 4.0%.',
    areaOrCoop: 'Diện tích liên kết: 2.100 ha',
    footerTag: '1.200+ Hộ liên kết',
    imageUrl: STITCH_IMAGES.cinnamonSticks,
    imageAlt: 'Quế ống điếu Yên Bái',
    featuredProductId: 'cigar-cassia',
  },
  {
    id: 'chu-se',
    regionIndex: 'Vùng 2 · Gia Lai (Chư Sê)',
    title: 'Hồ tiêu Đen Chư Sê',
    location: 'Cao nguyên Hồ tiêu',
    hsCode: 'HS 0904.11.20 · GIA LAI',
    description:
      'Trồng trên đất đỏ bazan Tây Nguyên, hạt chắc đạt tỷ trọng 550–600 g/L, tiệt trùng hơi nước giữ trọn hương Piperine.',
    areaOrCoop: 'Diện tích liên kết: 850 ha',
    footerTag: 'Chuẩn ASTA & FAQ',
    imageUrl: STITCH_IMAGES.chusePepperTerrace,
    imageAlt: 'Hồ tiêu đen hữu cơ trên đất đỏ bazan Chư Sê, Gia Lai',
    featuredProductId: 'black-pepper-550',
  },
  {
    id: 'van-quan',
    regionIndex: 'Vùng 3 · Lạng Sơn (Văn Quan)',
    title: 'Hoa Hồi Văn Quan',
    location: 'Rừng Hồi Bản địa',
    hsCode: 'HS 0909.61.00 · LẠNG SƠN',
    description:
      'Hồi 8 cánh đều màu cánh gián, phơi sấy tự nhiên giữ nguyên hàm lượng Anethole và tinh dầu thơm nồng đặc trưng.',
    areaOrCoop: 'Diện tích liên kết: 450 ha',
    footerTag: 'Vụ Thu – Đông',
    imageUrl: STITCH_IMAGES.starAnise,
    imageAlt: 'Hoa hồi Lạng Sơn sấy khô',
    featuredProductId: 'star-anise',
  },
];

export const SOURCING_REGIONS_DETAIL: SourcingRegion[] = [
  {
    ...HOME_SOURCING_CARDS[0],
    title: 'Thủ phủ Quế Rừng',
    description:
      'Độ cao 600–900m, khí hậu ẩm mát quanh năm tạo nên vỏ quế dày và hàm lượng tinh dầu cao nhất Việt Nam.',
  },
  {
    ...HOME_SOURCING_CARDS[1],
    title: 'Cao nguyên Hồ tiêu',
    description:
      'Đất đỏ bazan màu mỡ, canh tác theo mô hình trụ sống sinh thái (cây muồng, keo) giúp giảm xói mòn và sâu bệnh.',
  },
  {
    ...HOME_SOURCING_CARDS[2],
    title: 'Rừng Hồi Bản địa',
    description:
      'Rừng hồi cổ thụ trên 25 năm tuổi, thu hái thủ công hai vụ Xuân và Thu để giữ nguyên 8 cánh đều đẹp.',
  },
];

export const HARVEST_CALENDAR: HarvestCalendarItem[] = [
  {
    product: 'Quế Cassia Yên Bái',
    harvestSeason: 'Tháng 3–5 (Vụ Xuân) & Tháng 8–10 (Vụ Thu)',
    coldStorage: '800 MT sẵn sàng',
    deliveryCapacity: 'Quanh năm (14–21 ngày)',
  },
  {
    product: 'Hồ tiêu Đen & Trắng',
    harvestSeason: 'Tháng 2 – Tháng 4 hàng năm',
    coldStorage: '1.200 MT sẵn sàng',
    deliveryCapacity: 'Quanh năm (10–15 ngày)',
  },
  {
    product: 'Hoa Hồi 8 cánh',
    harvestSeason: 'Tháng 8 – Tháng 11 (Vụ Mùa)',
    coldStorage: '350 MT sẵn sàng',
    deliveryCapacity: 'Quanh năm (14–21 ngày)',
  },
];

export const FACTORY_PROCESS_STEPS: FactoryStep[] = [
  {
    step: 'Bước 1 · Tiếp nhận & Phân loại',
    title: 'Tiếp nhận & Phân loại',
    description:
      'Kiểm tra độ ẩm đầu vào, mã hóa lô hàng theo từng hợp tác xã trồng quế/tiêu.',
  },
  {
    step: 'Bước 2 · Rửa sạch & Sấy nhiệt kín',
    title: 'Rửa sạch & Sấy nhiệt kín',
    description:
      'Sấy tuần hoàn ở 45–50°C giúp giữ nguyên hàm lượng tinh dầu và màu sắc tự nhiên.',
  },
  {
    step: 'Bước 3 · Tách màu Laser & Sàng rung',
    title: 'Tách màu Laser & Sàng rung',
    description:
      'Loại bỏ hoàn toàn tạp chất, hạt lép và mảnh vỡ dưới 0.5%.',
  },
  {
    step: 'Bước 4 · Tiệt trùng Hơi nước (Steam)',
    title: 'Tiệt trùng Hơi nước (Steam)',
    description:
      'Diệt khuẩn 99.9% (Salmonella, E.Coli âm tính) mà không làm biến đổi hương vị.',
  },
  {
    step: 'Bước 5 · Dò kim loại & Đóng gói',
    title: 'Dò kim loại & Đóng gói',
    description:
      'Kiểm tra qua máy dò kim loại Fe/Non-Fe/SUS trước khi niêm phong bao Kraft/Carton.',
  },
  {
    step: 'Bước 6 · Cấp CoA & Xuất cảng',
    title: 'Cấp CoA & Xuất cảng',
    description:
      'Lưu mẫu đối chứng 24 tháng, cấp CoA độc lập SGS/Eurofins theo yêu cầu Buyer.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso-haccp',
    title: 'ISO 22000:2018 & HACCP',
    code: 'CERT-MQV-ISO22000-2026',
    issuer: 'SGS Vietnam / Bureau Veritas',
    validUntil: '12/2027',
    scope: 'Sơ chế, tiệt trùng hơi nước, nghiền bột và đóng gói gia vị xuất khẩu',
    description:
      'Hệ thống quản lý an toàn thực phẩm được tái đánh giá định kỳ hàng năm bởi tổ chức quốc tế.',
    icon: 'shield',
    tone: 'primary',
  },
  {
    id: 'usda-eu-organic',
    title: 'USDA & EU Organic',
    code: 'ORG-VN-83920-EC848',
    issuer: 'Control Union Certifications',
    validUntil: '10/2027',
    scope: '3.400 ha vùng nguyên liệu Văn Yên, Chư Sê, Văn Quan & dây chuyền chế biến tách biệt',
    description:
      'Chứng nhận vùng nguyên liệu và dây chuyền chế biến hữu cơ tách biệt hoàn toàn với hàng thông thường.',
    icon: 'eco',
    tone: 'secondary',
  },
  {
    id: 'fda-halal-kosher',
    title: 'FDA, Halal & Kosher',
    code: 'FDA-FEI-3018492014',
    issuer: 'U.S. FDA / Halal Vietnam / OK Kosher',
    validUntil: 'Thường niên',
    scope: 'Xuất khẩu trực tiếp vào thị trường Hoa Kỳ, EU, Trung Đông (UAE) và Nhật Bản',
    description:
      'Đăng ký cơ sở thực phẩm FDA Hoa Kỳ và chứng nhận Halal/Kosher cho thị trường Trung Đông & Bắc Mỹ.',
    icon: 'public',
    tone: 'primary',
  },
];

export const HOME_SPECS_ROWS = [
  {
    productId: 'cigar-cassia',
    name: 'Quế Ống Điếu (Cinnamon Stick)',
    hsCode: '0906.11.00',
    oil: '≥ 4.0%',
    moisture: '≤ 13.5%',
    moq: '5 MT',
  },
  {
    productId: 'split-cassia',
    name: 'Quế Chẻ / Vụn (Split / Broken)',
    hsCode: '0906.19.00',
    oil: '≥ 3.5%',
    moisture: '≤ 13.5%',
    moq: '10 MT',
  },
  {
    productId: 'black-pepper-550',
    name: 'Hồ tiêu Đen 550g/L (Steam)',
    hsCode: '0904.11.20',
    oil: '≥ 2.2%',
    moisture: '≤ 12.5%',
    moq: '15 MT',
  },
  {
    productId: 'white-pepper-630',
    name: 'Hồ tiêu Trắng (White Pepper)',
    hsCode: '0904.11.10',
    oil: '≥ 2.0%',
    moisture: '≤ 12.0%',
    moq: '10 MT',
  },
  {
    productId: 'star-anise',
    name: 'Hoa Hồi 8 cánh (Star Anise)',
    hsCode: '0909.61.00',
    oil: '≥ 8.0%',
    moisture: '≤ 13.0%',
    moq: '5 MT',
  },
];
