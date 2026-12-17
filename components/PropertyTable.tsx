
import { formatPrice } from "@/app/lib/formatPrice";
import { PropertyTableProps } from "@/types";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function PropertyTable({
  properties,
  onEdit,
  onDelete,
}: PropertyTableProps) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        Properties List
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Area</th>
              <th className="p-2 border">City</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Rooms</th>
              <th className="p-2 border">Slug</th>
              <th className="p-2 border">Image</th>
              <th className="p-2 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {properties.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center p-4 text-gray-500">
                  No properties available
                </td>
              </tr>
            ) : (
              properties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50">
                  <td className="p-2 border">{property.area} Marla</td>
                  <td className="p-2 border">{property.city}</td>
                 <td className="p-2 border" title={`Rs. ${property.price?.toLocaleString() ?? "-"}`}>
                 Rs. {formatPrice(property.price)}
                   </td>
                  <td className="p-2 border">{property.room}</td>
                  <td className="p-2 border">{property.slug}</td>

                  <td className="p-2 border">
                  {property.imageUrl ? (
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}${property.imageUrl}`}
                      alt={property.city ?? "Property"}
                      className="w-16 h-12 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400">No image</span>
                  )}
                </td>

                  <td className="p-2 border">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onEdit(property.id!)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                        aria-label="Edit property"
                      >
                        <FaEdit size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(property.id!)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                        aria-label="Delete property"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
