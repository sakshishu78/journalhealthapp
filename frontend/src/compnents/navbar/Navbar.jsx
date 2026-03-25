import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from "react-js-loader";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const user = localStorage.getItem('tokenUser');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('tokenUser');
      setIsLoggedIn(false);
      navigate('/login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  const handleDelete = (e) => {
    e.preventDefault();
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await fetch(`http://localhost:8000/delete-user/${user}`, {
        method: 'DELETE',
      });
      localStorage.removeItem('token');
      localStorage.removeItem('tokenUser');
      setIsLoggedIn(false);
      navigate('/login');
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const closeModal = () => {
    setShowDeleteModal(false);
  };

  return (
    <>
      <div className="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <header className="w-full">
          <nav
            className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
            aria-label="Global"
          >
            <div className="flex flex-1 items-center">
              <a href="/" className="flex items-center gap-3">
                <span className="sr-only">Your Company</span>
                <img
                  className="h-10 w-10 rounded-full object-cover"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQZrRgwuKA5JrFS4glBVgzvmPDhhPjWrObr-D01xeKZQ&s"
                  alt="Your Company"
                />
                <span className="hidden sm:block text-lg font-bold text-gray-900">
                  MindCare
                </span>
              </a>
            </div>

            <div className="flex lg:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 transition"
                onClick={toggleMobileMenu}
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </button>
            </div>

           <div className="hidden lg:flex lg:items-center lg:gap-x-5 flex-wrap">
              <a href={`/${user}/mood`} className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition">
                Mood Tracker
              </a>
              <a href={`/${user}/therapist`} className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition">
                AI Therapist
              </a>
              <a href={`/${user}/quiz`} className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition">
                Quiz
              </a>
              <a href={`/${user}/anonymoussharing`} className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition">
                Anonymous Sharing
              </a>
                <a href={`/${user}/crisis`} className="text-sm font-semibold text-red-600 hover:text-red-700 transition whitespace-nowrap">
    Crisis Help
  </a>
            </div>

            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              {isLoggedIn ? (
                <div className="relative ml-3">
                  <button
                    type="button"
                    className="flex rounded-full border border-gray-200 shadow-sm hover:shadow-md transition"
                    id="user-menu-button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={toggleDropdown}
                  >
                    <span className="sr-only">Open user menu</span>
                    <img
                      className="h-10 w-10 rounded-full object-cover"
                      src="https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg?size=338&ext=jpg&ga=GA1.1.2082370165.1716336000&semt=ais_user"
                      alt="Profile"
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      className="absolute right-0 z-20 mt-3 w-52 overflow-hidden rounded-xl bg-white py-2 shadow-xl ring-1 ring-gray-200"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="user-menu-button"
                      tabIndex="-1"
                    >
                      <a
                        href={`/${user}/profile`}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                      >
                        Your Profile
                      </a>
                      <a
                        onClick={(e) => handleLogout(e)}
                        href="#"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                        role="menuitem"
                      >
                        Sign out
                      </a>
                      <a
                        onClick={handleDelete}
                        href="#"
                        className="block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                        role="menuitem"
                      >
                        Delete Profile
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <a href="/login" className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition">
                  Login <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-white shadow-md" role="dialog" aria-modal="true">
              <div className="px-4 py-4 sm:px-6">
                <div className="mb-4 flex items-center justify-between">
                  <a href="/" className="flex items-center gap-3">
                    <span className="sr-only">Your Company</span>
                    <img
                      className="h-10 w-10 rounded-full object-cover"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQZrRgwuKA5JrFS4glBVgzvmPDhhPjWrObr-D01xeKZQ&s"
                      alt="Your Company"
                    />
                    <span className="text-lg font-bold text-gray-900">MindCare</span>
                  </a>

                  <button
                    type="button"
                    className="rounded-md p-2 text-gray-700 hover:bg-gray-100 transition"
                    onClick={toggleMobileMenu}
                  >
                    <span className="sr-only">Close menu</span>
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <div className="space-y-2">
                  <a href={`/${user}/mood`} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-gray-900 hover:bg-gray-50">
                    Mood Tracker
                  </a>
                  <a href={`/${user}/therapist`} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-gray-900 hover:bg-gray-50">
                    AI Therapist
                  </a>
                  <a href={`/${user}/quiz`} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-gray-900 hover:bg-gray-50">
                    Quiz
                  </a>
                  <a href={`/${user}/anonymoussharing`} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-gray-900 hover:bg-gray-50">
                    Anonymous Sharing
                  </a>
                 
                  <a href={`/${user}/crisis`} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-red-600 hover:bg-red-50">
  Crisis Help 🚨
</a>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-4">
                  {isLoggedIn ? (
                    <div className="relative">
                      <button
                        type="button"
                        className="flex rounded-full border border-gray-200 shadow-sm"
                        id="user-menu-button-mobile"
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        onClick={toggleDropdown}
                      >
                        <span className="sr-only">Open user menu</span>
                        <img
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg?size=338&ext=jpg&ga=GA1.1.2082370165.1716336000&semt=ais_user"
                          alt="Profile"
                        />
                      </button>

                      {dropdownOpen && (
                        <div
                          className="absolute left-0 z-20 mt-3 w-52 overflow-hidden rounded-xl bg-white py-2 shadow-xl ring-1 ring-gray-200"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="user-menu-button-mobile"
                          tabIndex="-1"
                        >
                          <a
                            href={`/${user}/profile`}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            Your Profile
                          </a>
                          <a
                            onClick={(e) => handleLogout(e)}
                            href="#"
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            Sign out
                          </a>
                          <a
                            onClick={handleDelete}
                            href="#"
                            className="block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                            role="menuitem"
                          >
                            Delete Profile
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <a href="/login" className="text-sm font-semibold text-gray-900">
                      Login <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex min-h-screen items-center justify-center px-4 py-6 text-center">
            <div className="fixed inset-0 bg-black/50 transition-opacity" aria-hidden="true"></div>

            <div
              className="relative z-10 w-full max-w-md transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div className="px-6 pt-6 pb-4">
                <h3 className="text-lg font-semibold text-gray-900" id="modal-title">
                  Delete Profile
                </h3>
                <div className="mt-2">
                  <p className="text-sm text-gray-500">
                    Are you sure you want to delete your profile? This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 bg-gray-50 px-6 py-4">
                <button
                  onClick={closeModal}
                  type="button"
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  type="button"
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;