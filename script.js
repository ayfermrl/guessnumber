'use strict';
const againBtn = document.querySelector('.again');
const checkBtn = document.querySelector('.check');
const hintMessage = document.querySelector('.message');
const currentScore = document.querySelector('.score');
const highScore = document.querySelector('.highscore');

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let high = 0;

checkBtn.addEventListener('click', function () {
  const inputValue = Number(document.querySelector('.guess').value);
  if (!inputValue) {
    hintMessage.textContent = 'Lütfen Sayı Giriniz.';
  } else if (inputValue < 1 || inputValue > 20) {
    hintMessage.textContent = '1 ile 20 arasında bir sayı gir!';
    document.querySelector('.guess').value = '';
  } else if (inputValue < secretNumber) {
    if (score > 1) {
      hintMessage.textContent = 'Çok düşük';
      score--;
      currentScore.textContent = score;
    } else {
      hintMessage.textContent = 'Kaybettin';
      currentScore.textContent = 0;
    }
  } else if (inputValue > secretNumber) {
    if (score > 1) {
      hintMessage.textContent = 'Çok yüksek';
      score--;
      currentScore.textContent = score;
    } else {
      hintMessage.textContent = 'Kaybettin';
      currentScore.textContent = 0;
    }
  } else if (inputValue === secretNumber) {
    hintMessage.textContent = 'Gizli Sayıyı Buldun';
    if (score > high) {
      high = score;
      highScore.textContent = high;
    }
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60bc82';

    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').style.color = '#60bc82';
    document.querySelectorAll('button').forEach(btn => {
      btn.style.color = '#60bc82';
    });
  }
});

againBtn.addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
  hintMessage.textContent = 'Tahmin Etmeye Başla...';
  score = 20;
  currentScore.textContent = score;
  document.querySelector('body').style.backgroundColor = '#783737';
  document.querySelector('.number').style.color = '#783737';
  document.querySelectorAll('button').forEach(btn => {
    btn.style.color = '#783737';
  });
});
