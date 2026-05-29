import Link from 'next/link';

export default function CareGuidesPage() {
  return (
    <div className="flex-grow w-full pt-16">
      {/* 1. Header: Hero Section */}
      <section className="relative pt-section-gap pb-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
        <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-deep-forest mb-stack-md">Panduan Perawatan Tanaman</h1>
        <p className="font-body-lg text-body-lg text-sage-text max-w-2xl mx-auto">
          Pelajari cara terbaik untuk merawat dan menumbuhkan hutan urban Anda. Panduan ahli kami akan membantu tanaman Anda tidak hanya bertahan hidup, tetapi juga berkembang dengan indah.
        </p>
      </section>

      {/* 2. Care Essentials Grid */}
      <section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-deep-forest mb-stack-lg text-center">Pilar Perawatan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Card 1: Penyiraman */}
          <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-16 h-16 bg-secondary-fixed rounded-full flex items-center justify-center mx-auto mb-stack-md">
              <span className="material-symbols-outlined text-primary text-[32px]">water_drop</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-stack-sm">Penyiraman</h3>
            <p className="font-body-md text-body-md text-sage-text">
              Kunci penyiraman adalah keseimbangan. Biarkan lapisan atas tanah mengering sebelum menyiram kembali. Overwatering adalah penyebab utama masalah tanaman indoor.
            </p>
          </div>

          {/* Card 2: Pencahayaan */}
          <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-16 h-16 bg-secondary-fixed rounded-full flex items-center justify-center mx-auto mb-stack-md">
              <span className="material-symbols-outlined text-primary text-[32px]">light_mode</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-stack-sm">Pencahayaan</h3>
            <p className="font-body-md text-body-md text-sage-text">
              Sebagian besar tanaman tropis menyukai cahaya terang tidak langsung. Hindari sinar matahari siang yang terik secara langsung karena dapat menghanguskan daun.
            </p>
          </div>

          {/* Card 3: Kelembaban & Suhu */}
          <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-16 h-16 bg-secondary-fixed rounded-full flex items-center justify-center mx-auto mb-stack-md">
              <span className="material-symbols-outlined text-primary text-[32px]">device_thermostat</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-stack-sm">Kelembaban &amp; Suhu</h3>
            <p className="font-body-md text-body-md text-sage-text">
              Jaga suhu ruangan antara 18°C hingga 24°C. Tanaman tropis menyukai kelembaban tinggi; pertimbangkan untuk menggunakan humidifier atau misting rutin.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Guides by Category */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-deep-forest mb-stack-lg text-center">Panduan Berdasarkan Kategori</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Category 1 */}
            <Link href="#" className="group block bg-surface-white rounded-xl overflow-hidden botanical-shadow">
              <div className="h-48 w-full bg-surface-dim relative overflow-hidden">
                <img 
                  alt="Panduan merawat tanaman indoor berdaun lebar" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLlTw-9R_mwSMsBSS-78Y6SdkbXTBZfHrztyUsPkRsK75BxQ6JZupVMaa99pJQudjd2BgmXRwDVPlmQBvv58uXAz3gc2TOR4xNZfYXubcj-tH7ASPJTBpWuwpMtASF1Hk16NVVJ73kALWdzrnukWj1z4sxO7jB7Jb2Sv1CtqqAoJMph6pL1dIYb3rqiYkLzNVOafg2FnuW4Wbz3Wvo7y5McoKPDUlN1lARttjXyKL2-_EV4r0R0HJwtf-7MWEX2hQfs0hyUHp8NS4"
                />
              </div>
              <div className="p-stack-md">
                <h3 className="font-headline-sm text-headline-sm text-deep-forest flex items-center justify-between">
                  Tanaman Indoor
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </h3>
                <p className="font-body-md text-body-md text-sage-text mt-stack-sm">Pelajari cara merawat Monstera, Calathea, dan Philodendron kesayangan Anda.</p>
              </div>
            </Link>

            {/* Category 2 */}
            <Link href="#" className="group block bg-surface-white rounded-xl overflow-hidden botanical-shadow">
              <div className="h-48 w-full bg-surface-dim relative overflow-hidden">
                <img 
                  alt="Panduan merawat kaktus dan sukulen" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMQvzV-qjlMHiNXObOOhspNdPBNBjnwCEEvcekwNyNI-LWoO5u4gEfCoRLUqe0Uri-wLKsphF6PwhW0i724lFIC4nuj2bVNsHmiXHTxkGIKrU80QS6KQGbQGXB1fM_annM_Z7B0mL3MVuRl_rJJGdH3VPBWd-ZG2MHP3-GXn26TdIY5lh7RdceNo9I2pSpC8jR5tSXthG8YaWbVt528PVSKCpuwXJvcnASNrX3DYCSk9LE-6I7ZOPXz-6xewpmV3MqNVu6kqy6RWQ"
                />
              </div>
              <div className="p-stack-md">
                <h3 className="font-headline-sm text-headline-sm text-deep-forest flex items-center justify-between">
                  Succulent &amp; Kaktus
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </h3>
                <p className="font-body-md text-body-md text-sage-text mt-stack-sm">Rahasia merawat tanaman tahan bengkak yang tidak membutuhkan banyak air.</p>
              </div>
            </Link>

            {/* Category 3 */}
            <Link href="#" className="group block bg-surface-white rounded-xl overflow-hidden botanical-shadow">
              <div className="h-48 w-full bg-surface-dim relative overflow-hidden">
                <img 
                  alt="Panduan tanaman pembersih udara seperti lidah mertua" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ6nYaAPoY7I4S904lGXoN3sYZ3xO7dI-YpKDnCBSwzhO1DD1UPg-UTZ6bqyNygXj-AXOOx-lE3u_NWAQud69zl3z0fap2wIBbNT2UJrP6kDROfIrsttBJqW5QfRRNhx5Q_VTA67spqIL1KyMJricb021GHfmgl3NjqMSfnDc42PHpPXS1KYF_UDC0UtL4B3sgns5QM1sf3-Tp1a7oUIyIjR2uNI15WMK9MLD4Yn2YIOS_vLO7zHKRmRCV6cc60IMiBh6aKYzqNmQ"
                />
              </div>
              <div className="p-stack-md">
                <h3 className="font-headline-sm text-headline-sm text-deep-forest flex items-center justify-between">
                  Tanaman Pembersih Udara
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </h3>
                <p className="font-body-md text-body-md text-sage-text mt-stack-sm">Maksimalkan manfaat kesehatan dari Sansevieria dan Spider Plant di rumah Anda.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
