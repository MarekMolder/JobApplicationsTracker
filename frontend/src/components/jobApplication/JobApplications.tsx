import { Edit, Plus, Trash2 } from "lucide-react";
import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useJobApplications } from "../../hooks/useJobApplications";
import { useModal } from "../../hooks/useModal";
import { useToast } from "../../hooks/useToast";
import { Button, Modal, LoadingSpinner, SearchFilter, Pagination } from "../common";
import { paginate, filterBySearch } from "../../utils";
import JobApplicationForm from "./JobApplicationForm";
import type { JobApplication } from "../../types/jobApplication.types";

const ITEMS_PER_PAGE = 10;

const JobApplications = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pipelineId = searchParams.get("pipelineId");
  
  const { isOpen, openModal, closeModal } = useModal();
  const { success, error: showError } = useToast();
  const [editingApplication, setEditingApplication] = useState<JobApplication | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { jobApplications, loading, error, deleteJobApplication } = useJobApplications(pipelineId);

  // Filter job applications by search term
  const filteredApplications = useMemo(() => {
    return filterBySearch(jobApplications, searchTerm, [
      'companyName',
      'roleTitle',
      'location',
      'notes',
      'applicationStage',
      'applicationPriority',
    ]);
  }, [jobApplications, searchTerm]);

  // Paginate filtered applications
  const { paginatedItems, totalPages } = useMemo(() => {
    const result = paginate(filteredApplications, currentPage, ITEMS_PER_PAGE);
    return result;
  }, [filteredApplications, currentPage]);

  // Reset to first page when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleDelete = async (application: JobApplication) => {
    if (!confirm(`Are you sure you want to delete application for "${application.companyName}"?`)) {
      return;
    }
    
    if (!pipelineId) {
      showError('Pipeline ID is missing');
      return;
    }
    
    try {
      await deleteJobApplication(application.id);
      success(`Application for "${application.companyName}" deleted successfully`);
    } catch (err: any) {
      console.error('Failed to delete job application:', err);
      showError(err.message || 'Failed to delete job application. Please try again.');
    }
  };

  const handleEdit = (application: JobApplication) => {
    setEditingApplication(application);
    openModal();
  };

  const handleCloseModal = () => {
    setEditingApplication(null);
    closeModal();
  };

  const handleFormSuccess = () => {
    handleCloseModal();
    if (editingApplication) {
      success('Job application updated successfully');
    } else {
      success('Job application created successfully');
    }
  };

  // No pipeline ID
  if (!pipelineId) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-rose-200/60 overflow-hidden p-8">
        <div className="text-center">
          <p className="text-rose-600 font-semibold mb-2">Pipeline ID is required</p>
          <p className="text-gray-600 text-sm">Please select a pipeline first.</p>
          <Button variant="secondary" onClick={() => navigate('/pipeline')} className="mt-4">
            Go to Pipelines
          </Button>
        </div>
      </div>
    );
  }

  // Loading state
  if (loading && jobApplications.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-pink-100/60 overflow-hidden p-8">
        <div className="flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  // Error state
  if (error && jobApplications.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-rose-200/60 overflow-hidden p-8">
        <div className="text-center">
          <p className="text-rose-600 font-semibold mb-2">Error loading job applications</p>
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
            <h2 className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">Job Applications</h2>
            <p className="text-sm text-gray-500">Select an application to view its details.</p>
          </div>

          <Button variant="primary" onClick={openModal}>
            <Plus className="w-4 h-4 mr-2" />
            Create application
          </Button>
        </div>

        {/* Search */}
        <div className="px-6 py-4 border-b border-pink-100/60">
          <SearchFilter
            searchValue={searchTerm}
            onSearchChange={handleSearchChange}
            placeholder="Search by company, role, location, stage, priority..."
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-pink-50/50 to-sky-50/50 border-b border-pink-100/60">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Company</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Location</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Stage</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Priority</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Applied Date</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-pink-50/50">
              {paginatedItems.map((app) => (
                <tr
                  key={app.id}
                  className="hover:bg-pink-50/50 transition-all duration-300"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{app.companyName}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{app.roleTitle}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{app.location || '-'}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      app.applicationStage === 'APPLIED' ? 'bg-blue-100 text-blue-700' :
                      app.applicationStage === 'INTERVIEW' ? 'bg-yellow-100 text-yellow-700' :
                      app.applicationStage === 'OFFER' ? 'bg-green-100 text-green-700' :
                      app.applicationStage === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {app.applicationStage}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      app.applicationPriority === 'HIGH' ? 'bg-red-100 text-red-700' :
                      app.applicationPriority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {app.applicationPriority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-700">
                    {app.appliedDate ? new Date(app.appliedDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(app)}
                        title="Edit application"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(app)}
                        title="Delete application"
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
          {filteredApplications.length === 0 && !loading && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium mb-2">
                {searchTerm ? 'No applications found matching your search' : 'No applications found'}
              </p>
              <p className="text-sm">
                {searchTerm ? 'Try a different search term' : 'Create an application to start tracking.'}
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
        title={editingApplication ? "Edit Job Application" : "Create Job Application"} 
        size="lg"
      >
        <JobApplicationForm 
          onClose={handleFormSuccess} 
          application={editingApplication || undefined}
        />
      </Modal>
    </div>
  );
};

export default JobApplications;
