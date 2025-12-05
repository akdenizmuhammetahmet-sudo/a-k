// "İleri" butonuna tıklanınca animasyonu başlat
document.getElementById('start-button').addEventListener('click', function() {
    // "Başlangıç" ekranını gizle
    document.getElementById('intro-screen').style.display = 'none';
    
    // Animasyonu göster
    document.getElementById('animation-screen').style.display = 'block';
});
