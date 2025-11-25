const updateUser = async (newData) => {
  try {
    const token = localStorage.getItem("saxifa_token");
    await fetch("/api/user/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newData),
    });

    setUser(prev => ({ ...prev, ...newData }));
    toast.success("Profil yangilandi");
  } catch (err) {
    toast.error("Xato yuz berdi");
  }
};