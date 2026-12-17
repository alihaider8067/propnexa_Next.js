
"use client";

import { useState } from "react";
import { CITIES, City } from "@/types";
import { propertySchema, imageSchema } from "@/app/lib/schema";


import PropertyTable from "@/components/PropertyTable";
import { Properties } from "@/types";
import { createProperty, updateProperty, deleteProperty } from "@/app/lib/action";
export default function CreateForm({
  initialProperties,
}: {
  initialProperties: Properties[];
}) {
  const properties = initialProperties;

  const [area, setArea] = useState("");
  const [price, setPrice] = useState("");
  const [room, setRoom] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [city, setCity] = useState<City | "">("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editingProperty, setEditingProperty] = useState<Properties | null>(null);

  // RESET FORM
  const resetForm = () => {
    setArea("");
    setCity("");
    setPrice("");
    setRoom("");
    setImage(null);
    setEditingProperty(null);
  };

  // EDIT PROPERTY
  const handleEdit = (id: string) => {
    const property = properties.find((p) => p.id === id);
    if (!property) return;

    setEditingProperty(property);
    setArea(String(property.area ?? ""));
    setCity(property.city ?? "");
    setPrice(String(property.price ?? ""));
    setRoom(String(property.room ?? ""));
    setImage(null);

    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // OPEN DELETE MODAL
  const handleDelete = (id: string) => {
    setSelectedPropertyId(id);
    setShowDeleteModal(true);
    setError("");
    setSuccess("");
  };

  // CONFIRM DELETE
const confirmDelete = async () => {
  if (!selectedPropertyId || isDeleting) return;

  setIsDeleting(true);
  const result = await deleteProperty(selectedPropertyId);
  setIsDeleting(false);

  if (result.error) {
    setError(result.error);
    setSuccess("");
    return; 
  }

  setSuccess(result.success!);
  setError("");
  setShowDeleteModal(false);
  setSelectedPropertyId(null);
};

  // CREATE / UPDATE PROPERTY
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const form = e.currentTarget;

  const slug = `${area}-marla-${city}`.toLowerCase().replace(/\s+/g, "-");

  // 1. Property fields validate
  const parsed = propertySchema.safeParse({ area, city, room, price, slug });
  if (!parsed.success) {
    setError(parsed.error.issues[0].message);
    setSuccess("");
    return;
  }

  // 2. Image validate (sirf create par zaroori, update par optional)
  if (!editingProperty || image) {
    const img = imageSchema.safeParse(image);
    if (!img.success) {
      setError(img.error.issues[0].message);
      setSuccess("");
      return;
    }
  }

  setError("");
  let result;

  if (editingProperty) {
    result = await updateProperty(editingProperty.id!, {
      ...parsed.data,
      imageUrl: editingProperty.imageUrl,
    });
  } else {
    const fd = new FormData();
    fd.append("Area", String(parsed.data.area));
    fd.append("City", parsed.data.city);
    fd.append("Room", String(parsed.data.room));
    fd.append("Price", String(parsed.data.price));
    fd.append("Slug", parsed.data.slug);
    fd.append("ImageUrl", "");
    fd.append("ImageFile", image!);
    result = await createProperty(fd);
  }

  if (result.error) {
    setError(result.error);
    setSuccess("");
    return;
  }

  setSuccess(result.success!);
  setError("");
  resetForm();
  form.reset();
};

  return (
    <div className="p-8 space-y-10">
      <div>
        <h1 className="text-3xl font-bold mb-6">
          {editingProperty ? "Update Property" : "Create Property"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block font-medium mb-2">Area (Marla)</label>
              <input
                type="number"
                step="0.1"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Enter area"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

<div>
  <label className="block font-medium mb-2">City</label>
  <select
    value={city}
    onChange={(e) => setCity(e.target.value as City)}
    className="w-full border rounded-lg p-3"
    required
  >
    <option value="">Select city</option>
    {CITIES.map((c) => (
      <option key={c} value={c}>{c}</option>
    ))}
  </select>
</div>

            <div>
              <label className="block font-medium mb-2">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Rooms</label>
              <input
                type="number"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="Enter rooms"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-medium mb-2">
                Property Image
                {editingProperty && " (optional)"}
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                className="w-full border rounded-lg p-3"
                required={!editingProperty}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-100 p-3 text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-md bg-green-100 p-3 text-green-700">
              {success}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              {editingProperty ? "Update Property" : "Create Property"}
            </button>

            {editingProperty && (
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setError("");
                  setSuccess("");
                }}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <PropertyTable
        properties={properties}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <h2
              id="delete-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Property
            </h2>

            <p className="mt-3 text-gray-600">
              Are you sure you want to delete this property?
              This action cannot be undone.
            </p>

            {error && (
              <div className="mt-4 rounded-md bg-red-100 p-3 text-red-700">
                {error}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedPropertyId(null);
                  setError("");
                }}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
