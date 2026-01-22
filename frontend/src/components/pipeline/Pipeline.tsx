import { Edit, Plus, Trash2 } from "lucide-react";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { usePipelines } from "../../hooks/usePipelines";
import { useModal } from "../../hooks/useModal";
import { useToast } from "../../hooks/useToast";
import { Button, Modal, LoadingSpinner, SearchFilter, Pagination } from "../common";
import { paginate, filterBySearch } from "../../utils";
import PipelineForm from "./PipelineForm";
import type { Pipeline as PipelineType, PipelineFormData } from "../../types/pipeline.types";

const ITEMS_PER_PAGE = 10;

function Pipeline() {
  const navigate = useNavigate();
  const { isOpen, openModal, closeModal } = useModal();
  const { success, error: showError } = useToast();
  const [editingPipeline, setEditingPipeline] = useState<PipelineType | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { pipelines, loading, error, deletePipeline, createPipeline, updatePipeline } = usePipelines();

  // Filter pipelines by search term
  const filteredPipelines = useMemo(() => {
    return filterBySearch(pipelines, searchTerm, ['title', 'description']);
  }, [pipelines, searchTerm]);

  // Paginate filtered pipelines
  const { paginatedItems, totalPages } = useMemo(() => {
    const result = paginate(filteredPipelines, currentPage, ITEMS_PER_PAGE);
    return result;
  }, [filteredPipelines, currentPage]);

  // Reset to first page when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const goToJobApplications = (pipelineId: string) => {
    navigate(`/jobapplication?pipelineId=${pipelineId}`);
  };

  const handleDelete = async (pipeline: PipelineType) => {
    if (!confirm(`Are you sure you want to delete "${pipeline.title}"?`)) {
      return;
    }
    
    try {
      await deletePipeline(pipeline.id);
      success(`Pipeline "${pipeline.title}" deleted successfully`);
    } catch (err: any) {
      console.error('Failed to delete pipeline:', err);
      showError(err.message || 'Failed to delete pipeline. Please try again.');
    }
  };

  const handleEdit = (pipeline: PipelineType) => {
    setEditingPipeline(pipeline);
    openModal();
  };

  const handleCloseModal = () => {
    setEditingPipeline(null);
    closeModal();
  };

  const handleCreate = async (data: PipelineFormData) => {
    await createPipeline(data);
    success('Pipeline created successfully');
  };

  const handleUpdate = async (id: string, data: PipelineFormData) => {
    // Include ID in the data for backend validation
    const updateData: PipelineFormData = {
      ...data,
      id: id,
    };
    await updatePipeline(id, updateData);
    success('Pipeline updated successfully');
  };

  const handleFormSuccess = () => {
    handleCloseModal();
  };

  // Loading state
  if (loading && pipelines.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-pink-100/60 overflow-hidden p-8">
        <div className="flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  // Error state
  if (error && pipelines.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-rose-200/60 overflow-hidden p-8">
        <div className="text-center">
          <p className="text-rose-600 font-semibold mb-2">Error loading pipelines</p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-pink-100/60 overflow-hidden">
        {/* Header + Create button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 border-b border-pink-100/60 bg-gradient-to-r from-pink-50/30 to-transparent">
          <div>
            <h2 className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">Pipelines</h2>
            <p className="text-sm text-gray-500">Select a pipeline to view job applications.</p>
          </div>

          <Button variant="primary" onClick={openModal}>
            <Plus className="w-4 h-4 mr-2" />
            Create pipeline
          </Button>
        </div>

        {/* Search */}
        <div className="px-6 py-4 border-b border-pink-100/60">
          <SearchFilter
            searchValue={searchTerm}
            onSearchChange={handleSearchChange}
            placeholder="Search pipelines by title or description..."
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-pink-50/50 to-sky-50/50 border-b border-pink-100/60">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Description</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-pink-50/50">
              {paginatedItems.map((pipeline) => (
                <tr
                  key={pipeline.id}
                  onClick={() => goToJobApplications(pipeline.id)}
                  className="cursor-pointer hover:bg-pink-50/50 transition-all duration-300"
                  title="Open job applications"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{pipeline.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{pipeline.description}</td>

                  <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(pipeline)}
                        title="Edit pipeline"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(pipeline)}
                        title="Delete pipeline"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* No data */}
          {filteredPipelines.length === 0 && !loading && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium mb-2">
                {searchTerm ? 'No pipelines found matching your search' : 'No pipelines found'}
              </p>
              <p className="text-sm">
                {searchTerm ? 'Try a different search term' : 'Create a pipeline to start tracking applications.'}
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-pink-100/60 bg-gradient-to-r from-transparent via-pink-50/30 to-transparent">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal 
        isOpen={isOpen} 
        onClose={handleCloseModal} 
        title={editingPipeline ? "Edit Pipeline" : "Create Pipeline"} 
        size="md"
      >
        <PipelineForm 
          onClose={handleFormSuccess} 
          pipeline={editingPipeline || undefined}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      </Modal>
    </div>
  );
}

export default Pipeline;
