/**
 * quiz.js — 发酵知识小测试
 * 5道单选题，点击即时反馈，全部答完显示得分
 */
var totalQuestions = 0;
var correctCount = 0;
var answeredCount = 0;

var questions = [
  {
    q: '1. 酸奶发酵的最佳温度是多少？',
    options: ['A. 20-25℃', 'B. 40-42℃', 'C. 60-70℃'],
    answer: 1,
  },
  {
    q: '2. 泡菜发酵过程中的主导微生物是什么？',
    options: ['A. 酵母菌', 'B. 乳酸菌', 'C. 霉菌'],
    answer: 1,
  },
  {
    q: '3. 酸奶的pH值降到多少时，酪蛋白发生凝固？',
    options: ['A. 7.0', 'B. 5.5', 'C. 4.6'],
    answer: 2,
  },
  {
    q: '4. 泡菜的最佳品尝期通常在发酵后的第几天？',
    options: ['A. 1-2天', 'B. 5-9天', 'C. 15天以上'],
    answer: 1,
  },
  {
    q: '5. 酸奶发酵必需的两种菌种是什么？',
    options: ['A. 大肠杆菌+葡萄球菌', 'B. 保加利亚乳杆菌+嗜热链球菌', 'C. 酵母菌+乳酸菌'],
    answer: 1,
  },
];

function handleOptionClick(questionIndex, optionIndex) {
  var qData = questions[questionIndex];
  var isCorrect = optionIndex === qData.answer;
  var questionEl = document.querySelector('.quiz-question[data-index="' + questionIndex + '"]');
  if (!questionEl) return;

  // 检查是否已答过
  if (questionEl.classList.contains('answered')) return;

  questionEl.classList.add('answered');
  answeredCount++;
  if (isCorrect) correctCount++;

  // 标记选项
  var options = questionEl.querySelectorAll('.quiz-option');
  options.forEach(function(opt, i) {
    opt.style.pointerEvents = 'none';
    if (i === qData.answer) {
      opt.classList.add('correct');
    }
    if (i === optionIndex && !isCorrect) {
      opt.classList.add('wrong');
    }
  });

  // 全部答完显示结果
  if (answeredCount === questions.length) {
    showResult();
  }
}

function showResult() {
  var resultEl = document.getElementById('quiz-result');
  if (!resultEl) return;

  var message = '';
  if (correctCount === 5) {
    message = '🏆 满分！你是发酵知识达人！';
  } else if (correctCount >= 3) {
    message = '👍 不错！你对发酵科学有很好的了解！';
  } else {
    message = '📚 还需要多学习哦，再看一遍页面内容吧！';
  }

  resultEl.innerHTML =
    '<div class="quiz-score">' +
    '<p style="font-size:1.3rem;font-weight:bold;margin-bottom:8px;">' +
    '答对 ' + correctCount + ' / ' + questions.length + ' 题</p>' +
    '<p>' + message + '</p>' +
    '<button class="btn btn-primary" id="quiz-retry" style="margin-top:16px;">重新测试</button>' +
    '</div>';

  var retryBtn = document.getElementById('quiz-retry');
  if (retryBtn) {
    retryBtn.addEventListener('click', resetQuiz);
  }
}

function resetQuiz() {
  correctCount = 0;
  answeredCount = 0;
  var resultEl = document.getElementById('quiz-result');
  if (resultEl) resultEl.innerHTML = '';

  document.querySelectorAll('.quiz-question').forEach(function(q) {
    q.classList.remove('answered');
    q.querySelectorAll('.quiz-option').forEach(function(opt) {
      opt.style.pointerEvents = 'auto';
      opt.classList.remove('correct', 'wrong');
    });
  });
}

/** 初始化知识问答 */
export function initQuiz() {
  totalQuestions = questions.length;

  questions.forEach(function(qData, qi) {
    var el = document.querySelector('.quiz-question[data-index="' + qi + '"]');
    if (!el) return;

    var options = el.querySelectorAll('.quiz-option');
    options.forEach(function(opt, oi) {
      opt.addEventListener('click', function() {
        handleOptionClick(qi, oi);
      });
    });
  });
}
