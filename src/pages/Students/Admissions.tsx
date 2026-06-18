import { UserPlus } from "lucide-react";
import GenericCrudPage, {
  CrudConfig,
} from "../../components/ui/GenericCrudPage";

import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import Modal from "@/components/ui/Modal";
import { motion } from 'framer-motion';



const admissionConfig: CrudConfig = {
  title: "Admissions",
  subtitle: "Manage new student applications and enrollments",
  icon: UserPlus,

  columns: [
    { key: "appNo", label: "App No." },
    { key: "name", label: "Applicant Name" },
    { key: "grade", label: "Applied Grade" },
    { key: "date", label: "Application Date" },
    { key: "status", label: "Status" },
  ],

  fields: [
    {
      name: "appNo",
      label: "Application Number",
      type: "text",
      required: true,
    },
    {
      name: "name",
      label: "Applicant Full Name",
      type: "text",
      required: true,
    },
    {
      name: "grade",
      label: "Applied Grade",
      type: "select",
      options: [
        {
          label: "Grade 1",
          value: "Grade 1",
        },
        {
          label: "Grade 2",
          value: "Grade 2",
        },
        {
          label: "Grade 3",
          value: "Grade 3",
        },
        {
          label: "Grade 4",
          value: "Grade 4",
        },
        {
          label: "Grade 5",
          value: "Grade 5",
        },
        {
          label: "Grade 6",
          value: "Grade 6",
        },
        {
          label: "Grade 7",
          value: "Grade 7",
        },
        {
          label: "Grade 8",
          value: "Grade 8",
        },
        {
          label: "Grade 9",
          value: "Grade 9",
        },
        {
          label: "Grade 10",
          value: "Grade 10",
        },
      ],
      required: true,
    },
    {
      name: "date",
      label: "Application Date",
      type: "date",
      required: true,
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        {
          label: "Pending",
          value: "Pending",
        },
        {
          label: "Approved",
          value: "Approved",
        },
        {
          label: "Rejected",
          value: "Rejected",
        },
      ],
      required: true,
    },
  ],

  initialData: [
    {
      id: "1",
      appNo: "APP-2025-001",
      name: "Kabir Singh",
      grade: "Grade 9",
      date: "2025-03-01",
      status: "Pending",
    },
    {
      id: "2",
      appNo: "APP-2025-002",
      name: "Meera Rao",
      grade: "Grade 10",
      date: "2025-03-02",
      status: "Approved",
    },
  ],
};

export default function Admissions() {
const [data, setData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // Reset form when modal opens/closes
  const openModal = (item?: any) => {
    setEditingItem(item || null);
    if (item) {
      reset(item);
    } else {
      reset({});
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => reset({}), 200);
  };

  const onSubmit = (formData: any) => {
    if (editingItem) {
      setData(data.map(d => (d.id === editingItem.id ? { ...d, ...formData } : d)));
    } else {
      const newItem = { id: Math.random().toString(36).substring(7), ...formData };
      setData([newItem, ...data]);
    }
    closeModal();
  };

  const confirmDelete = (item: any) => {
    setItemToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = () => {
    if (itemToDelete) {
      setData(data.filter(d => d.id !== itemToDelete.id));
    }
    setIsDeleteModalOpen(false);
    setItemToDelete(null);
  };

  // Filtering & Pagination
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    return data.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [data, searchQuery]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const headerActions = (
    <button
      onClick={() => openModal()}
      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300 transition-all"
    >
      <Plus size={16} />
      Add New
    </button>
  );

  return (

    <div className="space-y-6">
      <PageHeader title={admissionConfig.title} subtitle={admissionConfig.subtitle} actions={headerActions} />

      <Card noPadding>
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search records..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition-colors"
            />
          </div>
          <div className="text-sm text-slate-500 font-medium">
            Total Records: {filteredData.length}
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {admissionConfig.columns.map((col, i) => (
                  <th key={i} className="px-6 py-4 font-semibold text-slate-600 uppercase tracking-wider text-[11px]">
                    {col.label}
                  </th>
                ))}
                <th className="px-6 py-4 font-semibold text-slate-600 uppercase tracking-wider text-[11px] text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentData.length > 0 ? (
                currentData.map((item, idx) => (
                  <motion.tr
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {admissionConfig.columns.map((col, i) => (
                      <td key={i} className="px-6 py-4 text-slate-700">
                        {col.render ? col.render(item[col.key], item) : (item[col.key] || '-')}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openModal(item)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => confirmDelete(item)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={admissionConfig.columns.length + 1} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Search size={32} className="text-slate-300" />
                      <p>No records found.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs font-medium text-slate-700 px-2">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Add/Edit Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? `Edit Record` : `Add New Record`}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {admissionConfig.fields.map((field, i) => (
              <div key={i} className={field.type === 'textarea' ? 'col-span-1 md:col-span-2' : ''}>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    {...register(field.name, { required: field.required })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white"
                  >
                    <option value="">Select...</option>
                    {field.options?.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    {...register(field.name, { required: field.required })}
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white"
                  />
                ) : (
                  <input
                    type={field.type}
                    {...register(field.name, { required: field.required })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white"
                  />
                )}
                {errors[field.name] && <span className="text-xs text-red-500 mt-1">This field is required</span>}
              </div>
            ))}
          </div>

          <div className="pt-4 mt-6 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md shadow-blue-200"
            >
              {editingItem ? 'Save Changes' : 'Create Record'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <AlertCircle size={24} className="text-red-600" />
          </div>
          <h4 className="text-lg font-bold text-slate-900 mb-2">Are you absolutely sure?</h4>
          <p className="text-sm text-slate-500 max-w-xs">
            This action cannot be undone. This will permanently delete the record from the database.
          </p>
        </div>
        <div className="pt-4 mt-4 border-t border-slate-100 flex justify-center gap-3">
          <button
            onClick={() => setIsDeleteModalOpen(false)}
            className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 w-full"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700 shadow-md shadow-red-200 w-full"
          >
            Delete Record
          </button>
        </div>
      </Modal>
    </div>

  )
}