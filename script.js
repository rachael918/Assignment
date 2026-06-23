const ctx = document.getElementById('attendanceChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon','Tue','Wed','Thu','Fri'],
        datasets: [{
            label: 'Attendance %',
            data: [70,90,95,85,92],
            borderWidth: 3
        }]
    },
    options: {
        responsive:true
    }
});