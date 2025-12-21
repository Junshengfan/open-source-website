// 模块2：保存会议记录
document.getElementById('meetingForm')?.addEventListener('submit', function(e) {
  e.preventDefault(); // 阻止表单刷新
  const meeting = {
    name: document.getElementById('meetingName').value,
    location: document.getElementById('location').value,
    date: document.getElementById('date').value,
    notes: document.getElementById('notes').value
  };
  // 保存到本地存储
  const meetings = JSON.parse(localStorage.getItem('meetings') || '[]');
  meetings.push(meeting);
  localStorage.setItem('meetings', JSON.stringify(meetings));
  alert('会议记录保存成功！');
  this.reset(); // 清空表单
});

// 其他模块功能可类比添加（如模块3心得记录、模块1教师输入等）
