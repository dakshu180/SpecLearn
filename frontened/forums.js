document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  const topicsList = document.getElementById('topicsList');
  const discussionSection = document.querySelector('.topic-discussion');
  const discussionList = document.getElementById('discussionList');
  const postForm = document.getElementById('postForm');
  const postContent = document.getElementById('postContent');
  const selectedTopicTitle = document.getElementById('selectedTopicTitle');
  const backToTopicsBtn = document.getElementById('backToTopicsBtn');

  const sampleTopics = [
    { id: 1, name: 'Math Help' },
    { id: 2, name: 'Managing Visual Disability' },
    { id: 3, name: 'General Questions & Support' }
  ];

  const discussions = {
    1: [
      { id: 101, author: 'Student A', content: 'How to solve quadratic equations?', replies: [{ id: 201, author: 'Tutor', content: 'Use the quadratic formula...' }] },
      { id: 102, author: 'Student B', content: 'Explain fractions?', replies: [] },
    ],
    2: [
      { id: 103, author: 'Student C', content: 'Best screen readers for blind students?', replies: [] }
    ],
    3: []
  };

  let currentTopicId = null;

  function showTopics() {
    discussionSection.hidden = true;
    topicsList.parentElement.hidden = false;
    topicsList.innerHTML = sampleTopics.map(t => `<li tabindex="0" role="button" data-id="${t.id}">${t.name}</li>`).join('');
  }

  function showDiscussion(topicId) {
    currentTopicId = topicId;
    const topic = sampleTopics.find(t => t.id === topicId);
    selectedTopicTitle.textContent = topic ? topic.name : 'Discussion';

    discussionList.innerHTML = '';

    const topicDiscussions = discussions[topicId] || [];
    if (topicDiscussions.length === 0) {
      discussionList.innerHTML = '<li>No posts yet. Be the first!</li>';
    } else {
      topicDiscussions.forEach(post => {
        const repliesHTML = post.replies.map(r => `<li><strong>${r.author}:</strong> ${r.content}</li>`).join('');
        discussionList.innerHTML += `<li><strong>${post.author}:</strong> ${post.content}<ul>${repliesHTML}</ul></li>`;
      });
    }

    topicsList.parentElement.hidden = true;
    discussionSection.hidden = false;
    postContent.value = '';
  }

  topicsList.addEventListener('click', (e) => {
    if (e.target.dataset.id) {
      showDiscussion(Number(e.target.dataset.id));
    }
  });

  backToTopicsBtn.addEventListener('click', () => {
    showTopics();
  });

  postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = postContent.value.trim();
    if (!content) return alert('Please enter a message.');

    // Add post to discussion (in real app, send to backend)
    discussions[currentTopicId] = discussions[currentTopicId] || [];
    discussions[currentTopicId].push({
      id: Date.now(),
      author: 'You',
      content,
      replies: []
    });

    showDiscussion(currentTopicId);
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert('Logged out.');
    window.location.href = 'login.html';
  });

  showTopics();
});
