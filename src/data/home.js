import { PenTool, Armchair, Home, LampCeiling } from 'lucide-react';

export const homeData = {
    hero: {
        badge: "Aqil WpInterior",
        headline: {
            line1: "Ruang Impian yang Dirancang untuk Anda",
        },
        description: "Kami percaya setiap ruang memiliki cerita dan kami membantu mewujudkannya.",
        bgImage: "/images/aqil-assets-final/Design-Ruang-Tamu-Premium-Aqil-Interior.webp",
        cta: [
            { text: "Konsultasi Gratis", link: "https://wa.me/6285240788381", variant: "primary" },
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
            "/images/aqil-assets-final/Bevel+Bedroom-3-Aqil-Interior.jpg",
            "/images/aqil-assets-final/Bevel+Bedroom-4-Aqil-Interior.webp",
            "/images/aqil-assets-final/Bevel+Bedroom-5-Aqil-Interior.webp",
            "/images/aqil-assets-final/Kitchen-Set-Project-Aqil-Interior.webp",
            "/images/aqil-assets-final/Bedroom-Aqil-2-Interior.webp",
            "/images/aqil-assets-final/Lobby-Aqil-2-Interior.webp"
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
                title: "Desain Interior",
                desc: "Layanan desain interior menyeluruh mulai dari pengembangan konsep, perencanaan ruang, pemilihan material, hingga tahap realisasi.",
            },
            {
                icon: Armchair,
                title: "Custome Furniture",
                desc: "Kami menyediakan layanan pembuatan furnitur dan detail interior custom untuk meningkatkan fungsi sekaligus karakter visual ruangan.",
            },
            {
                icon: Home,
                title: "Kaca & Partisi Interior",
                desc: "Kami menyediakan solusi kaca dan partisi interior untuk menciptakan pembagian ruang yang modern, elegan, dan fungsional.",
            },
            {
                icon: LampCeiling,
                title: "Ceiling & Flooring Solution",
                desc: "Kami menyediakan solusi plafon dan flooring dengan material berkualitas dan hasil yang rapi.",
            },
        ]
    },
    featuredProjects: {
        badge: "Portofolio Kami",
        title: "Proyek Terbaik",
        cta: { text: "Lihat Semua Proyek", link: "/portfolio" }
    }
};
