document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('userName').value;
    alert("Sayın " + name + ", mesajınız Sabri Yiğit'e iletilmek üzere sisteme kaydedilmiştir.");
    this.reset();
});