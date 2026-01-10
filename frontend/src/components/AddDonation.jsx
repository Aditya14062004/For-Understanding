import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/api";
import "./AddDonation.css";

const AddDonation = () => {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    weight: "",
  });

  const [avatar, setAvatar] = useState(null);

  // 🔴 React Query mutation
  const addDonationMutation = useMutation({
    mutationFn: (data) => api.post("/donations/add", data),

    onSuccess: (res) => {
      alert(res.data.message || "Donation added successfully");

      // reset form
      setFormData({ name: "", quantity: "", weight: "" });
      setAvatar(null);

      // 🔄 refetch donations list if needed
      queryClient.invalidateQueries({ queryKey: ["donations"] });
    },

    onError: (error) => {
      alert(error.response?.data?.message || "Failed to add donation");
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setAvatar(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("quantity", formData.quantity);
    data.append("weight", formData.weight);
    if (avatar) data.append("avatar", avatar);

    // 🔥 React Query handles async + loading + errors
    addDonationMutation.mutate(data);
  };

  return (
    <div className="donation-container">
      <form
        className="donation-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <h2>Add Donation</h2>

        <input
          type="text"
          name="name"
          placeholder="Donation name (e.g. Cooked Rice)"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="quantity"
          placeholder="Quantity (e.g. 20 plates)"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="weight"
          placeholder="Weight (kg)"
          value={formData.weight}
          onChange={handleChange}
          required
        />

        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button type="submit" disabled={addDonationMutation.isLoading}>
          {addDonationMutation.isLoading ? "Adding..." : "Add Donation"}
        </button>
      </form>
    </div>
  );
};

export default AddDonation;