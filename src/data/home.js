import { PenTool, Armchair, Home, Building2 } from 'lucide-react';

export const homeData = {
    hero: {
        badge: "Aqil WpInterior",
        headline: {
            line1: "Ruang Impian yang Dirancang untuk Anda",
        },
        description: "Kami percaya setiap ruang memiliki cerita dan kami membantu mewujudkannya.",
        bgImage: "/images/aqil-assets-final/Design-Ruang-Tamu-Premium-Aqil-Interior.webp",
        cta: [
            { text: "Konsultasi Gratis", link: "/contact", variant: "primary" },
            { text: "Lihat Portfolio", link: "/portfolio", variant: "outlineWhite" }
        ]
    },
    introGallery: {
        headline: "Solusi Interior yang Dirancang Dengan Tujuan yang Jelas",
        description: "Dari konsep hingga realisasi, kami menghadirkan desain interior yang mengutamakan estetika, kenyamanan, dan fungsi. Setiap detail dirancang dengan cermat untuk menciptakan ruang yang bernilai jangka panjang.",
        stats: [
            { value: "200+", label: "Konsumen" },
            { value: "10+", label: "Tahun Pengalaman" },
        ],
        gallery: [
            "/images/aqil-assets-final/Design-Bedroom-Premium-Aqil-Interior.webp",
            "/images/aqil-assets-final/Design-Bedroom-Mewah-Aqil-Interior.webp",
            "/images/aqil-assets-final/Design-Kitchen-Set-Premium-Aqil-Interior.webp",
            "/images/aqil-assets-final/Design-Lobby-Premium-Aqil-Interior.webp",
            "/images/aqil-assets-final/Design-Ruang-Keluarga-Aqil-Interior.webp",
            "/images/aqil-assets-final/office-glass.jpg"
        ]
    },
    about: {
        badge: "TENTANG AQIL INTERIOR",
        image: "/images/aqil-assets-final/Design-Bedroom-Premium-Aqil-Interior.webp",
        alt: "Zen Bedroom Design",
        headline: {
            normal: "Lebih dari Sekadar Desain.",
            highlight: "Kualitas yang Bertahan Lama"
        },
        description: [
            "Aqil WpInterior berfokus pada desain interior premium dan furnitur custom yang dibuat secara khusus sesuai kebutuhan klien. Kami menggabungkan prinsip desain modern dengan kualitas pengerjaan yang detail dan presisi.",
            ""
        ],
        features: [
            'Konsep interior yang disesuaikan untuk setiap klien',
            'Material berkualitas tinggi dan pengerjaan presisi',
            'Penanganan proyek dari awal hingga akhir'
        ],
        cta: { text: "Selengkapnya", link: "/about" }
    },
    services: {
        badge: "Layanan Kami",
        title: "Apa yang Kami Kerjakan",
        description: "Kami menyediakan layanan interior dan furnitur secara menyeluruh, dirancang untuk memenuhi kebutuhan estetika dan fungsi ruang Anda.",
        bgService: "/images/aqil-assets-final/Design-Kitchen-Set-Simple-Aqil-Interior.webp",
        items: [
            {
                icon: PenTool,
                title: "Design Interior",
                desc: "Perencanaan dan desain interior untuk hunian dan ruang komersial, meliputi tata ruang, material, pencahayaan, dan suasana ruang.",
            },
            {
                icon: Armchair,
                title: "Custome Furniture",
                desc: "Furnitur custom yang dirancang dan dibuat khusus agar selaras dengan karakter ruang dan kebutuhan fungsional Anda.",
            },
            {
                icon: Home,
                title: "Renovasi Interior",
                desc: "Renovasi Total atau Renovasi Sebagian untuk memperbaiki dan memperindah ruang Anda.",
            },
            {
                icon: Building2,
                title: "Proyek Komersial",
                desc: "Solusi interior untuk kantor, retail, dan hospitality yang memperkuat identitas brand dan pengalaman pengguna.",
            },
        ]
    },
    featuredProjects: {
        badge: "Portofolio Kami",
        title: "Proyek Terbaik",
        cta: { text: "Lihat Semua Proyek", link: "/portfolio" }
    }
};
