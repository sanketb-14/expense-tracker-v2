import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserCircle, Mail, Calendar, Shield, ArrowRight, Edit, CheckCircle, AlertCircle, X } from "lucide-react";

const DashBoardHome = () => {
  const { currentUser } = useAuth();
  
  const hasProfile = currentUser.displayName || currentUser.photoURL;
  const joinDate = currentUser.metadata?.creationTime 
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    : 'Recently';

  return (
    <div className="flex-1 p-4 lg:p-8 bg-base-100">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2">
            {hasProfile ? `Hello, ${currentUser.displayName }! 👋` : `Welcome Back! 👋 ${currentUser.email.split("@")[0]}`}
          </h1>
          <p className="text-base-content/60">
            {hasProfile 
              ? 'Great to see you again. Here\'s your dashboard overview.' 
              : 'Let\'s get your profile set up to get started.'}
          </p>
        </div>

        {hasProfile ? (
          /* Complete Profile View */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="lg:col-span-2 card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-xl">
              <div className="card-body">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Avatar */}
                  <div className="avatar">
                    <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      {currentUser.photoURL ? (
                        <img src={currentUser.photoURL} alt={currentUser.displayName} />
                      ) : (
                        <div className="flex items-center justify-center bg-primary text-primary-content text-3xl font-bold">
                          {currentUser.displayName?.charAt(0).toUpperCase() || 'U'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-base-content mb-2">
                      {currentUser.displayName}
                    </h2>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center sm:justify-start gap-2 text-base-content/70">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{currentUser.email}</span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2 text-base-content/70">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Member since {joinDate}</span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <div className="badge badge-success gap-2">
                          <CheckCircle className="w-3 h-3" />
                          Profile Complete
                        </div>
                        {currentUser.emailVerified ? (
                          <div className="badge badge-info gap-2">
                            <Shield className="w-3 h-3" />
                            Verified
                          </div>
                        ) : !currentUser.emailVerified && <p  className="badge badge-warning">Email is not verified  <X className="w-3 h-3" /></p>}
                      </div>
                      
                    </div>
                    
                 
                    
                    <Link to="profile" className="btn btn-primary btn-sm mt-4 gap-2">
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <div className="card bg-primary text-primary-content shadow-lg">
                <div className="card-body">
                  <h3 className="card-title text-lg">Account Status</h3>
                  <div className="stat-value text-2xl">Active</div>
                  <p className="text-sm opacity-80">Your account is in good standing</p>
                </div>
              </div>

              <div className="card bg-base-200 shadow-lg">
                <div className="card-body">
                  <h3 className="card-title text-lg">Quick Actions</h3>
                  <div className="space-y-2 mt-2">
                    <Link to="setting" className="btn btn-sm btn-outline w-full justify-start gap-2">
                      <Shield className="w-4 h-4" />
                      Settings
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Incomplete Profile View */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Setup Card */}
            <div className="card bg-gradient-to-br from-warning/20 to-error/10 shadow-xl border-2 border-warning/30">
              <div className="card-body">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-warning/20 rounded-lg">
                    <AlertCircle className="w-8 h-8 text-warning" />
                  </div>
                  <div className="flex-1">
                    <h2 className="card-title text-2xl mb-2">Complete Your Profile</h2>
                    <p className="text-base-content/70 mb-4">
                      Welcome! To get the most out of your account, please take a moment to complete your profile information.
                    </p>
                    
                    <div className="bg-base-100 rounded-lg p-4 mb-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-warning"></div>
                        <span className="text-sm">Add your display name</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-warning"></div>
                        <span className="text-sm">Upload a profile picture</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-success"></div>
                        <span className="text-sm text-base-content/60">
                          Email: {currentUser.email}
                        </span>
                      </div>
                    </div>

                    <Link to="profile" className="btn btn-warning gap-2 shadow-lg">
                      <UserCircle className="w-5 h-5" />
                      Update Profile Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

         
          
          </div>
        )}

        {/* Additional Info Section */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Account Type</div>
              <div className="stat-value text-2xl">Free</div>
              <div className="stat-desc">Basic features</div>
            </div>
          </div>
          
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Email Status</div>
              <div className={`stat-value text-2xl ${currentUser.emailVerified ? "text-green-400" : " text-warning"}`}>
                {currentUser.emailVerified ? '✓' : '○'}
              </div>
              <div className="stat-desc">
                {currentUser.emailVerified ? 'Verified' : 'Not verified'}
              </div>
            </div>
          </div>
          
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Last Sign In</div>
              <div className="stat-value text-xl">Today</div>
              <div className="stat-desc">Active now</div>
            </div>
          </div>
          
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Profile Status</div>
              <div className="stat-value text-xl">
                {hasProfile ? '100%' : '40%'}
              </div>
              <div className="stat-desc">
                {hasProfile ? 'Complete' : 'Incomplete'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashBoardHome;