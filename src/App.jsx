import React, { useState, useEffect, useMemo } from "react";
import Header from "./components/Header/Header";
import ActionPanel from "./components/ActionPanel/ActionPanel";
import HabitGrid from "./components/WeeklyView/HabitGrid";
import DailyStatus from "./components/DailyStatus/DailyStatus";
import MonthlyView from "./components/MonthlyView/MonthlyView";
import NotesContainer from "./components/NotesView/NotesContainer";
import Login from "./components/Auth/Login";
import ProfilePage from "./components/Profile/ProfilePage";
import { auth, db } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { logOut } from "./firebaseUtils";

function App() {
  const [habits, setHabits] = useState([]); // Start empty
  const [habitStatus, setHabitStatus] = useState({}); // Start empty
  const [user, setUser] = useState(null); // Track the actual Firebase user
  const [notes, setNotes] = useState([]);
  const [sleepData, setSleepData] = useState([]);
  const [activeView, setActiveView] = useState("Week");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome!",
      message: "Start blooming by completing your first habit!",
      time: "Just now",
      type: "info",
    },
  ]);

  //Fetching data on login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userDocRef = doc(db, "users", currentUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          const data = userDoc.data();
          // Only overwrite if the cloud actually has data
          if (data.habits && data.habits.length > 0) {
            setHabits(data.habits);
            setHabitStatus(data.habitStatus || {});
            setNotes(data.notes || []);
            setSleepData(data.sleepData || []);
          } else if (habits.length > 0) {
            // IF CLOUD IS EMPTY BUT LOCAL HAS DATA: Push local to cloud
            await setDoc(
              userDocRef,
              {
                habits: habits,
                habitStatus: habitStatus,
                notes: notes,
                sleepData: sleepData,
              },
              { merge: true },
            );
          }
        } else {
          // BRAND NEW USER: If they made habits before signing up, save them now
          if (habits.length > 0) {
            await setDoc(userDocRef, {
              email: currentUser.email,
              habits: habits,
              habitStatus: habitStatus,
              notes: notes,
              sleepData: sleepData,
              createdAt: new Date(),
            });
          }
        }
      } else {
        // Clear state on logout so the next person doesn't see your data
        setHabits([]);
        setHabitStatus({});
        setNotes([]);
        setSleepData([]);
      }
    });
    return () => unsubscribe();
  }, [auth]); // Add auth to dependencies

  const toggleHabit = async (habitId, dateKey) => {
    const key = `${habitId}-${dateKey}`;
    const newStatus = ((habitStatus[key] || 0) + 1) % 3;
    const newHabitStatus = { ...habitStatus, [key]: newStatus };
    setHabitStatus(newHabitStatus); // Update UI immediately

    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      // Use merge: true so we don't overwrite the 'habits' list
      await setDoc(
        userDocRef,
        { habitStatus: newHabitStatus },
        { merge: true },
      );
    }
  };

  const addHabit = async (name) => {
    if (!name.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: name,
      icon: "🌱",
    };

    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    setNewHabitName("");
    setIsModalOpen(false);

    // SAVE TO CLOUD
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { habits: updatedHabits }, { merge: true });
    }
  };

  const deleteHabit = async (id) => {
    const updatedHabits = habits.filter((habit) => habit.id !== id);
    setHabits(updatedHabits);

    // SAVE TO CLOUD IMMEDIATELY
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { habits: updatedHabits }, { merge: true });
    }
  };
  // Navigation functions
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (activeView === "Week") newDate.setDate(currentDate.getDate() - 7);
    else newDate.setMonth(currentDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (activeView === "Week") newDate.setDate(currentDate.getDate() + 7);
    else newDate.setMonth(currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  //   const handleLogout = async () => {
  //   try {
  //     await logOut();
  //     setActiveView("Week"); // optional
  //   } catch (error) {
  //     console.error("Logout failed:", error);
  //   }
  // };

  // const getDateKey = (date) => date.toISOString().split("T")[0];

  // const addNotification = (title, message) => {
  //   const newNotif = {
  //     id: Date.now(),
  //     title,
  //     message,
  //     time: "Just now",
  //     type: "bloom",
  //   };
  //   setNotifications((prev) => [newNotif, ...prev].slice(0, 5)); // Keep only the latest 5
  // };

  if (!user) return <Login />;

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf2f8]">
      <>
        <Header
          currentDate={currentDate}
          setCurrentDate={setCurrentDate}
          user={user} // Pass user info to header if you want to show their name
        />

        <main className="flex-grow p-8 px-12">
          {/* TOP ROW: Greeting and Icons */}
          {activeView !== "Profile" && (
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-bold text-[#8cc63f]">
                  Hey there, Bloom
                </h1>
                <img
                  src="/HeaderFlower.png"
                  className="w-10 h-10"
                  alt="flower"
                />
              </div>

              <div className="flex items-center gap-5 relative">
                {/* INTERACTIVE BELL */}
                <div
                  className="relative cursor-pointer"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <img
                    src="/bell.png"
                    alt="notifications"
                    className="w-8 h-8 object-contain"
                  />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-400 w-3 h-3 rounded-full border-2 border-white animate-pulse"></span>
                  )}

                  {showNotifications && (
                    <div className="absolute right-0 top-12 w-80 bg-white rounded-[35px] shadow-2xl p-6 z-50 border-4 border-[#fde2e9] animate-fade-in">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-black text-gray-800">
                          Bloom Updates
                        </h4>
                        <button
                          onClick={() => setNotifications([])}
                          className="text-[10px] font-bold text-gray-400 hover:text-red-400"
                        >
                          Clear All
                        </button>
                      </div>

                      <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {notifications.length === 0 ? (
                          <p className="text-xs text-gray-400 text-center py-4 italic">
                            No new updates yet!
                          </p>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              className="bg-[#fdf2f8] p-3 rounded-2xl border border-white"
                            >
                              <p className="text-[10px] font-black text-[#8cc63f] mb-1">
                                🌸 {n.title}
                              </p>
                              <p className="text-[11px] font-bold text-gray-600 leading-tight">
                                {n.message}
                              </p>
                              <p className="text-[9px] text-gray-400 mt-2 font-medium">
                                {n.time}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <img
                  src="/profile.png"
                  alt="profile"
                  onClick={() => setActiveView("Profile")}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform"
                />
              </div>
            </div>
          )}

          {/* NAVIGATION PANEL (ONLY ONE INSTANCE HERE) */}
          {activeView !== "Profile" && (
            <ActionPanel
              activeView={activeView}
              setActiveView={setActiveView}
              onAddClick={() => setIsModalOpen(true)}
            />
          )}

          <div className="mt-12">
            {activeView === "Week" && (
              <div className="flex flex-col lg:flex-row gap-16">
                <div className="flex-grow">
                  <HabitGrid
                    currentDate={currentDate}
                    onPrev={handlePrev}
                    onNext={handleNext}
                    habits={habits}
                    habitStatus={habitStatus}
                    toggleHabit={toggleHabit}
                  />
                </div>
                <aside className="w-full lg:w-80">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    Today's Goal
                  </h3>
                  {/* Pass the habits list here! */}
                  <DailyStatus
                    habits={habits}
                    onDeleteHabit={deleteHabit}
                    habitStatus={habitStatus}
                    toggleHabit={toggleHabit}
                  />
                </aside>
              </div>
            )}
            {activeView === "Month" && (
              <MonthlyView
                habits={habits}
                habitStatus={habitStatus}
                toggleHabit={toggleHabit}
                currentDate={currentDate}
                sleepData={sleepData}
                setSleepData={setSleepData}
                user={user}
              />
            )}
            {activeView === "Notes" && (
              <NotesContainer notes={notes} setNotes={setNotes} user={user} />
            )}
            {activeView === "Profile" && (
              <ProfilePage
                user={user}
                habits={habits}
                habitStatus={habitStatus}
                onLogout={() => {
                  logOut(); // This is the logic you were missing
                  setActiveView("Week");
                }}
                onBack={() => setActiveView("Week")}
              />
            )}
          </div>
        </main>
      </>

      {/* ADD HABIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-[35px] shadow-xl w-96 flex flex-col gap-4 border-4 border-[#fde2e9]">
            <h2 className="text-2xl font-black text-gray-800">New Habit</h2>
            <input
              autoFocus
              className="p-4 rounded-2xl bg-[#fdf2f8] outline-none border-2 border-transparent focus:border-[#8cc63f] font-bold"
              placeholder="Habit name (e.g. Read 10 mins)"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 font-bold text-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => addHabit(newHabitName)}
                className="flex-1 bg-[#8cc63f] text-white py-3 rounded-2xl font-black"
              >
                Bloom!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
