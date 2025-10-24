const STORAGE_KEY = 'userProfiles';


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Get all users from localStorage
export const getAllUsers = async () => {
  await delay(500); 
  

  try {
    const usersData = localStorage.getItem(STORAGE_KEY);
    return usersData ? JSON.parse(usersData) : [];
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

// Add a new user to localStorage
export const addUser = async (userData) => {
  await delay(500); 
  try {
    const users = await getAllUsers();
    const newUser = {
      id: userData.id || Date.now(),
      name: userData.name,
      email: userData.email,
      contact: userData.contact,
      profileImage: userData.profileImage || null
    };
    
    users.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    return newUser;
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
};

// Delete a user from localStorage
export const deleteUser = async (userId) => {
  await delay(500); 
  
  try {
    const users = await getAllUsers();
    const updatedUsers = users.filter(user => user.id !== userId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

// Get a single user by ID
export const getUserById = async (userId) => {
  await delay(500); 
  try {
    const users = await getAllUsers();
    return users.find(user => user.id === userId) || null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

// Update a user
export const updateUser = async (userId, userData) => {
  await delay(500); 
  
  try {
    const users = await getAllUsers();
    const userIndex = users.findIndex(user => user.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    
    const updatedUser = {
      ...users[userIndex],
      ...userData
    };
    
    users[userIndex] = updatedUser;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    return updatedUser;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};