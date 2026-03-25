import React, { useState } from 'react';
import Navbar from '../navbar/Navbar';
import { useNavigate } from 'react-router-dom';

const CreateJournal = () => {
  const [title, setTitle] = useState('');
  const [article, setArticle] = useState('');
  const [tags, setTags] = useState('');
  const [coverPicture, setCoverPicture] = useState(null);

  const user = localStorage.getItem('tokenUser');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!title.trim() || !article.trim()) {
      alert("Title and Article are required");
      return;
    }

    // ✅ Debug log
    console.log("Sending:", { title, article, tags });

    const formData = new FormData();
    formData.append('title', title);
    formData.append('article', article);

    // ✅ convert tags to array
    const tagArray = tags
      ? tags.split(',').map(t => t.trim())
      : [];

    formData.append('tags', JSON.stringify(tagArray));

    if (coverPicture) {
      formData.append('coverPicture', coverPicture);
    }

    try {
      const response = await fetch(`http://localhost:8000/${user}`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Journal created:', data);

        // ✅ clear form
        setTitle('');
        setArticle('');
        setTags('');
        setCoverPicture(null);

        navigate(`/${user}/profile`);
      } else {
        console.error('Backend Error:', data);
        alert(data.message || "Failed to create journal");
      }

    } catch (error) {
      console.error('Error:', error);
      alert("Something went wrong");
    }
  };

  const handleFileChange = (e) => {
    setCoverPicture(e.target.files[0]);
  };

  return (
    <>
      <Navbar />

      <div className="w-screen mt-32">
        <div className="max-w-md mx-auto bg-white rounded-lg overflow-hidden shadow-md">
          
          <div className="px-6 py-4" style={{
            background: 'linear-gradient(to right, #D1D5DB, #E5E7EB, #F3F4F6)'
          }}>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Create Journal
            </h2>

            <form onSubmit={handleSubmit}>

              {/* Title */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Enter title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border rounded w-full py-2 px-3"
                />
              </div>

              {/* Article */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Article
                </label>
                <textarea
                  placeholder="Write your journal here..."
                  value={article}
                  onChange={(e) => setArticle(e.target.value)}
                  className="border rounded w-full py-2 px-3 h-32"
                />
              </div>

              {/* Tags */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Tags
                </label>
                <input
                  type="text"
                  placeholder="stress, life, study"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="border rounded w-full py-2 px-3"
                />
              </div>

              {/* Cover Image */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Cover Picture
                </label>
                <input type="file" onChange={handleFileChange} />
              </div>

              {/* Buttons */}
              <div className="flex justify-between">

                <button
                  type="button"
                  onClick={() => {
                    setTitle('');
                    setArticle('');
                    setTags('');
                    setCoverPicture(null);
                  }}
                  className="bg-gray-700 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Save
                </button>

              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateJournal;