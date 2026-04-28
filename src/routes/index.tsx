import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f4f8f3', color: '#263238' }}>
      {/* Hero */}
      <header
        style={{
          background: 'linear-gradient(rgba(27,94,32,0.82), rgba(27,94,32,0.82)), url("/placeholder.png") center/cover no-repeat',
          color: 'white',
          textAlign: 'center',
          padding: '80px 20px',
        }}
      >
        <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', fontWeight: 800 }}>
          Transform Your Body, Change Your Life. Start Today
        </h1>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.7 }}>
          Mengubah tubuh bukan hanya tentang penampilan, tetapi tentang membangun versi terbaik dari diri Anda.
          Dengan kebiasaan sehat, olahraga teratur, dan pola makan seimbang, Anda bisa meningkatkan energi,
          percaya diri, dan kualitas hidup.
        </p>
      </header>

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '30px 20px' }}>

        {/* Why Transform */}
        <section className="kotak kotak-hijau" style={{ background: 'white', padding: '25px', marginBottom: '30px', borderRadius: '16px', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', border: '1px solid #e0e0e0', borderLeft: '6px solid #2e7d32' }}>
          <h2 style={{ color: '#1b5e20', marginTop: '10px' }}>Why Transforming Your Body Matters</h2>
          <p>
            Transformasi tubuh memberikan dampak besar dalam berbagai aspek kehidupan. Ketika tubuh menjadi lebih sehat,
            pikiran juga menjadi lebih kuat. Perubahan kecil yang dilakukan setiap hari dapat menghasilkan perubahan besar
            dalam jangka panjang.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Physical Health Benefits</h3>
          <p>
            Ketika Anda mulai berolahraga secara rutin dan menjaga pola makan, tubuh akan menjadi lebih bugar,
            metabolisme meningkat, dan risiko berbagai penyakit dapat berkurang.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Meningkatkan Kekuatan dan Stamina</h4>
          <p>
            Latihan fisik seperti jalan cepat, angkat beban, bersepeda, atau berenang dapat membantu memperkuat otot,
            tulang, dan jantung. Dengan stamina yang lebih baik, aktivitas harian terasa lebih ringan.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Mendukung Berat Badan Ideal</h4>
          <p>
            Kombinasi antara olahraga dan makanan bergizi membantu tubuh membakar kalori lebih efektif.
            Berat badan ideal bukan hanya membuat penampilan lebih baik, tetapi juga mendukung kesehatan jangka panjang.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Mental and Emotional Growth</h3>
          <p>
            Transformasi tubuh juga berdampak pada kesehatan mental. Saat tubuh bergerak, otak melepaskan hormon endorfin
            yang dapat meningkatkan suasana hati dan mengurangi stres.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Membangun Disiplin dan Percaya Diri</h4>
          <p>
            Konsistensi dalam olahraga dan pola makan sehat melatih kedisiplinan. Ketika Anda melihat perkembangan tubuh,
            rasa percaya diri akan meningkat secara alami.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Mengurangi Stres dan Kecemasan</h4>
          <p>
            Aktivitas fisik dapat menjadi cara positif untuk melepaskan tekanan. Olahraga membantu pikiran lebih tenang,
            tidur lebih nyenyak, dan emosi lebih stabil.
          </p>
        </section>

        {/* How to Start */}
        <section style={{ background: 'white', padding: '25px', marginBottom: '30px', borderRadius: '16px', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', border: '1px solid #e0e0e0' }}>
          <h2 style={{ color: '#1b5e20', marginTop: '10px' }}>How to Start Your Transformation Journey</h2>
          <p>
            Memulai perjalanan ini tidak harus rumit. Anda tidak perlu langsung melakukan perubahan besar.
            Mulailah dari langkah kecil yang realistis dan mudah dilakukan secara konsisten.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Set Clear and Realistic Goals</h3>
          <p>
            Menentukan tujuan yang jelas akan membantu Anda tetap fokus. Tujuan yang realistis membuat proses lebih mudah
            dijalani dan mengurangi risiko menyerah di tengah jalan.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Gunakan Metode SMART</h4>
          <p>
            Buat tujuan yang spesifik, terukur, dapat dicapai, relevan, dan memiliki batas waktu. Contohnya:
            "Saya ingin berjalan kaki 30 menit setiap hari selama 4 minggu."
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Ukur Progres Secara Berkala</h4>
          <p>
            Catat perkembangan seperti berat badan, lingkar pinggang, jumlah langkah, atau peningkatan kekuatan.
            Progres kecil tetap penting karena menunjukkan bahwa usaha Anda berjalan.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Create a Sustainable Routine</h3>
          <p>
            Rutinitas yang konsisten adalah kunci keberhasilan. Pilih aktivitas yang Anda sukai agar lebih mudah
            dilakukan dalam jangka panjang.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Atur Jadwal Latihan Mingguan</h4>
          <p>
            Anda bisa mulai dengan latihan 3 sampai 4 kali seminggu. Contohnya, Senin latihan kaki,
            Rabu latihan tubuh bagian atas, Jumat kardio, dan Minggu jalan santai.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Bangun Pola Makan Seimbang</h4>
          <p>
            Isi piring Anda dengan sumber protein, karbohidrat kompleks, lemak sehat, serta sayur dan buah.
            Hindari diet ekstrem karena sulit dipertahankan dalam jangka panjang.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Stay Consistent and Motivated</h3>
          <p>
            Motivasi mungkin datang dan pergi, tetapi konsistensi adalah yang membuat perubahan nyata terjadi.
            Jangan menunggu sempurna untuk memulai.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Fokus pada Kebiasaan, Bukan Kesempurnaan</h4>
          <p>
            Jika suatu hari Anda melewatkan latihan atau makan kurang sehat, jangan menyerah.
            Kembali lagi ke rutinitas keesokan harinya.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Cari Dukungan dari Orang Sekitar</h4>
          <p>
            Dukungan dari teman, keluarga, atau komunitas dapat membantu Anda lebih semangat.
            Anda juga bisa berlatih bersama agar proses terasa lebih menyenangkan.
          </p>
        </section>

        {/* Start Today */}
        <section style={{ background: 'white', padding: '25px', marginBottom: '30px', borderRadius: '16px', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', border: '1px solid #e0e0e0', borderLeft: '6px solid #2e7d32' }}>
          <h2 style={{ color: '#1b5e20', marginTop: '10px' }}>Start Today, Not Tomorrow</h2>
          <p>
            Banyak orang menunda perubahan karena merasa belum siap. Padahal, langkah kecil yang dimulai hari ini
            jauh lebih baik daripada rencana besar yang terus ditunda.
          </p>

          <h3 style={{ color: '#2e7d32', marginTop: '25px' }}>Langkah Pertama yang Bisa Dilakukan Hari Ini</h3>
          <p>
            Anda bisa memulai dengan minum air putih lebih banyak, berjalan kaki 15 menit, mengurangi minuman manis,
            atau menyiapkan makanan sehat sederhana.
          </p>

          <h4 style={{ color: '#388e3c', marginBottom: '5px' }}>Contoh Rencana Sederhana Hari Ini</h4>
          <p>
            Mulailah pagi dengan sarapan bergizi, lakukan olahraga ringan selama 20 menit, makan siang dengan menu seimbang,
            dan tidur lebih awal agar tubuh memiliki waktu pemulihan yang cukup.
          </p>
        </section>

        {/* Food Grid */}
        <section>
          <h2 style={{ color: '#1b5e20' }}>Healthy Food Ideas and Calories</h2>
          <p>
            Berikut contoh makanan sehat yang bisa Anda jadikan inspirasi menu harian. Setiap makanan dilengkapi penjelasan
            dan estimasi jumlah kalori per porsi.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginTop: '20px' }}>
            {products.map((product) => (
              <Link
                key={product.id}
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <article style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', transition: 'transform 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '18px' }}>
                    <h4 style={{ color: '#388e3c', marginBottom: '5px', marginTop: 0 }}>{product.name}</h4>
                    <p style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: 1.6 }}>{product.shortDescription}</p>
                    <span style={{ display: 'inline-block', background: '#e8f5e9', color: '#1b5e20', padding: '6px 12px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px' }}>
                      {product.calories}
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div style={{ background: '#fffde7', borderLeft: '6px solid #fbc02d', padding: '18px', borderRadius: '12px', marginTop: '20px' }}>
            <strong>Tips:</strong> Jika tujuan Anda menurunkan berat badan, pilih makanan tinggi protein dan serat.
            Jika tujuan Anda menaikkan massa otot, tambahkan porsi protein dan karbohidrat sehat sesuai kebutuhan.
          </div>
        </section>

      </main>

      <footer style={{ textAlign: 'center', backgroundColor: '#1b5e20', color: 'white', padding: '20px', marginTop: '40px' }}>
        <p style={{ margin: 0 }}>&copy; 2025 Healthy Lifestyle Website. Start your transformation today.</p>
      </footer>
    </div>
  )
}
