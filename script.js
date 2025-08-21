new Chart(document.getElementById('areaChart'), {
  type: 'line',
  data: {
    labels: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],
    datasets: [{
      label: 'Продажи (тыс. $)',
      data: [12,15,18,22,27,30,35,33,28,25,20,18],
      fill: true,
      borderColor: 'rgba(75,192,192,1)',
      backgroundColor: 'rgba(75,192,192,0.3)',
      tension: 0.3
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: ['Электроника','Одежда','Продукты','Спорт','Книги'],
    datasets: [{
      label: 'Продажи (тыс. $)',
      data: [120,90,150,70,45],
      backgroundColor: ['#36a2eb','#ff6384','#4bc0c0','#ffce56','#9966ff']
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('bubbleChart'), {
  type: 'bubble',
  data: {
    datasets: [{
      label: 'Клиенты',
      data: [
        { x: 20, y: 400, r: 8 },
        { x: 30, y: 1200, r: 12 },
        { x: 40, y: 2500, r: 18 },
        { x: 50, y: 3000, r: 14 },
        { x: 60, y: 1800, r: 10 }
      ],
      backgroundColor: 'rgba(255,99,132,0.6)'
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],
    datasets: [{
      label: 'Посетители (тыс.)',
      data: [5,7,6,8,12,15,10],
      borderColor: '#ffce56',
      backgroundColor: 'rgba(255,206,86,0.3)',
      fill: true,
      tension: 0.2
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('doughnutChart'), {
  type: 'doughnut',
  data: {
    labels: ['Chrome','Firefox','Safari','Edge'],
    datasets: [{
      label: 'Браузеры',
      data: [65,20,10,5],
      backgroundColor: ['#36a2eb','#ff6384','#ffcd56','#4bc0c0']
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('pieChart'), {
  type: 'pie',
  data: {
    labels: ['Россия','США','Германия','Китай'],
    datasets: [{
      data: [40,25,20,15],
      backgroundColor: ['#ff6384','#36a2eb','#ffce56','#4bc0c0']
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('mixedChart'), {
  data: {
    labels: ['Янв','Фев','Мар','Апр','Май'],
    datasets: [
      {
        type: 'bar',
        label: 'Доход',
        data: [10,20,30,25,40],
        backgroundColor: '#36a2eb'
      },
      {
        type: 'line',
        label: 'Расход',
        data: [8,15,25,20,35],
        borderColor: '#ff6384',
        fill: false
      }
    ]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('polarChart'), {
  type: 'polarArea',
  data: {
    labels: ['Север','Юг','Восток','Запад'],
    datasets: [{
      data: [11,16,7,14],
      backgroundColor: ['#36a2eb','#ff6384','#ffce56','#4bc0c0']
    }]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('radarChart'), {
  type: 'radar',
  data: {
    labels: ['Скорость','Сила','Ловкость','Выносливость','Интеллект'],
    datasets: [
      {label: 'Игрок A', data: [65,59,90,81,56], borderColor: '#36a2eb', backgroundColor: 'rgba(54,162,235,0.2)'},
      {label: 'Игрок B', data: [28,48,40,19,96], borderColor: '#ff6384', backgroundColor: 'rgba(255,99,132,0.2)'}
    ]
  },
  options: {responsive: true}
});

new Chart(document.getElementById('scatterChart'), {
  type: 'scatter',
  data: {
    datasets: [{
      label: 'Измерения',
      data: [
        {x: -10, y: 0},
        {x: 0, y: 10},
        {x: 10, y: 5},
        {x: 5, y: 20},
        {x: -5, y: -5}
      ],
      backgroundColor: '#36a2eb'
    }]
  },
  options: {
    responsive: true,
    scales: {
      x: { type: 'linear', position: 'bottom' }
    }
  }
});
