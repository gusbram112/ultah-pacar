// trigger to play music in the background with sweetalert
window.addEventListener("load", () => {
  Swal.fire({
    title: "Mau denger lagunya juga?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes",
    cancelButtonText: "No",
  }).then((result) => {
    if (result.isConfirmed) {
      document.querySelector(".song").play();
      animationTimeline();
    } else {
      animationTimeline();
    }
  });
});


// ================================
// ANIMASI UTAMA
// ================================
const animationTimeline = () => {

  // Ambil elemen
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  // ❗ FIX PALING PENTING
  // Jangan split huruf — ini bikin halaman blank
  // Biarkan apa adanya.
  // (hapus kode split huruf)


  // Animasi default
  const tl = new TimelineMax();

  tl.to(".container", 0.6, { visibility: "visible" })
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .from(".two", 0.4, { opacity: 0, y: 10 })
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=3.5")
    .to(".two", 0.7, { opacity: 0, y: 10 }, "-=1")
    .from(".three", 0.7, { opacity: 0, y: 10 })
    .to(".three", 0.7, { opacity: 0, y: 10 }, "+=3")
    .from(".four", 0.5, { scale: 0.2, opacity: 0 })
    .from(".fake-btn", 0.3, { scale: 0.2, opacity: 0 })

    // ❗ LANGSUNG tampilkan teks tanpa split span
    .to(".hbd-chatbox", 0.1, { opacity: 1 })

    // STOP DI SINI
    .call(() => {
      tl.pause();

      // Pastikan tombol bisa diklik
      document.getElementById("btnKirim").style.pointerEvents = "auto";
      document.getElementById("btnKirim").style.zIndex = "9999999";
    })

    // =============================
    // LANJUTAN SETELAH TOMBOL DIKLIK
    // =============================
    .to(".fake-btn", 0.1, {
      backgroundColor: "rgb(127, 206, 248)",
    })
    .to(".four", 0.5, {
      scale: 0.2,
      opacity: 0,
      y: -150
    }, "+=1")

    .from(".idea-1", 0.7, { opacity: 0, y: -20 })
    .to(".idea-1", 0.7, { opacity: 0, y: 20 }, "+=2.5")
    .from(".idea-2", 0.7, { opacity: 0, y: -20 })
    .to(".idea-2", 0.7, { opacity: 0, y: 20 }, "+=2.5")
    .from(".idea-3", 0.5, { opacity: 0, y: -20 })
    .to(".idea-3 strong", 0.5, {
      scale: 1.2,
      x: 10,
      backgroundColor: "rgb(232, 71, 143)",
      color: "#fff",
    })
    .to(".idea-3", 0.7, { opacity: 0, y: 20 }, "+=2")
    .from(".idea-4", 0.7, { opacity: 0, y: -20 })
    .to(".idea-4", 0.7, { opacity: 0, y: 20 }, "+=2.5")
    .from(".idea-5", 0.4, { opacity: 0, y: -20 }, "+=1.5")
    .to(".idea-5 span", 0.7, { rotation: 90, x: 8 }, "+=1.4")
    .to(".idea-5", 0.5, { scale: 0.2, opacity: 0 }, "+=2")
    // I L O V E U S O - muncul besar, lalu pelan hilang
.from(".idea-6 span", 0.8, {
    scale: 3,
    opacity: 0,
    rotation: 15,
    stagger: 0.1
  })
  .to(".idea-6 span", 0.8, {
    scale: 1,
    opacity: 1,
    rotation: 0,
    stagger: 0.1
  }, "+=0.3") // tampil dulu sebentar
  .to(".idea-6 span", 0.8, {
    opacity: 0,
    scale: 0.2,
    rotation: -20,
    stagger: 0.1
  }, "+=1") // hilang setelah 1 detik muncul  
    .from(".profile-picture", 2.2, {
      scale: 3.5,
      opacity: 0,
      x: 25,
      y: -25,
      rotationZ: -45,
    }, "-=2")
    .from(".hat", 0.5, {
      x: -100,
      y: 350,
      rotation: -180,
      opacity: 0,
    })
    .from(".wish-hbd", 0.7, { opacity: 0, y: -50 })
    .from(".wish h5", 0.5, {
      opacity: 0,
      y: 10,
    })
    .from(".nine p", 1, { opacity: 0, y: -20 })
    .to(".last-smile", 0.5, { rotation: 90 }, "+=1");


  // ▶️ LANJUT SETELAH TOMBOL DIKLIK
  document.getElementById("btnKirim").addEventListener("click", () => {
    tl.play();
  });

  // RESTART
  document.getElementById("replay").onclick = () => {
    window.location.reload();
  };
};
