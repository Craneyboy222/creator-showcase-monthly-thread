/* JavaScript */

// Basic script for handling UI interactions

document.addEventListener('DOMContentLoaded', function () {
  const upvoteButtons = document.querySelectorAll('.upvote');
  const downvoteButtons = document.querySelectorAll('.downvote');

  upvoteButtons.forEach(button => {
    button.addEventListener('click', function () {
      const postId = this.dataset.postId;
      fetch(`/api/posts/${postId}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ type: 'upvote' })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          this.classList.add('voted');
        } else {
          alert('Error voting on post');
        }
      })
      .catch(error => console.error('Error:', error));
    });
  });

  downvoteButtons.forEach(button => {
    button.addEventListener('click', function () {
      const postId = this.dataset.postId;
      fetch(`/api/posts/${postId}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ type: 'downvote' })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          this.classList.add('voted');
        } else {
          alert('Error voting on post');
        }
      })
      .catch(error => console.error('Error:', error));
    });
  });

});