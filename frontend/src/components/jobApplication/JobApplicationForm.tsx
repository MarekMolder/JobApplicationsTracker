import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Save, RotateCcw } from "lucide-react";
import { Input, Button } from "../common";
import { useJobApplications } from "../../hooks/useJobApplications";
import { usePipelines } from "../../hooks/usePipelines";
import { ApplicationStage, ApplicationPriority } from "../../types/common.types";
import type { JobApplicationFormData } from "../../types/jobApplication.types";
import type { JobApplication } from "../../types/jobApplication.types";

type Props = {
  onClose?: () => void;
  application?: JobApplication; // For edit mode
};

const JobApplicationForm = ({ onClose, application }: Props) => {
  const [searchParams] = useSearchParams();
  const pipelineIdFromUrl = searchParams.get("pipelineId");
  
  const { pipelines } = usePipelines();
  const { createJobApplication, updateJobApplication, loading } = useJobApplications(pipelineIdFromUrl);
  
  const isEditMode = !!application;
  const defaultPipelineId = application ? "" : (pipelineIdFromUrl || "");

  const [formData, setFormData] = useState<JobApplicationFormData>({
    id: application?.id,
    companyName: application?.companyName || "",
    roleTitle: application?.roleTitle || "",
    jobUrl: application?.jobUrl || undefined,
    location: application?.location || undefined,
    notes: application?.notes || undefined,
    nextFollowUpDate: application?.nextFollowUpDate 
      ? new Date(application.nextFollowUpDate).toISOString().slice(0, 16)
      : undefined,
    appliedDate: application?.appliedDate 
      ? new Date(application.appliedDate).toISOString().slice(0, 16)
      : undefined,
    applicationStage: application?.applicationStage || ApplicationStage.SAVED,
    applicationPriority: application?.applicationPriority || ApplicationPriority.MEDIUM,
    pipelineId: defaultPipelineId,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof JobApplicationFormData, string>>>({});

  // Update pipelineId if it changes in URL
  useEffect(() => {
    if (pipelineIdFromUrl && !isEditMode) {
      setFormData(prev => ({ ...prev, pipelineId: pipelineIdFromUrl }));
    }
  }, [pipelineIdFromUrl, isEditMode]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof JobApplicationFormData, string>> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!formData.roleTitle.trim()) {
      newErrors.roleTitle = "Role title is required";
    }

    if (!formData.pipelineId) {
      newErrors.pipelineId = "Pipeline is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      // Convert datetime-local format to ISO string
      const submitData: JobApplicationFormData = {
        ...formData,
        id: isEditMode ? application.id : undefined, // Include ID for updates
        nextFollowUpDate: formData.nextFollowUpDate 
          ? new Date(formData.nextFollowUpDate).toISOString()
          : undefined,
        appliedDate: formData.appliedDate 
          ? new Date(formData.appliedDate).toISOString()
          : undefined,
      };

      if (isEditMode && application) {
        await updateJobApplication(application.id, submitData);
      } else {
        if (!pipelineIdFromUrl) {
          alert("Pipeline ID is required");
          return;
        }
        await createJobApplication(submitData);
      }
      onClose?.();
    } catch (error: any) {
      console.error("Failed to save job application:", error);
      alert(error.message || "Failed to save job application. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData({
      companyName: application?.companyName || "",
      roleTitle: application?.roleTitle || "",
      jobUrl: application?.jobUrl || undefined,
      location: application?.location || undefined,
      notes: application?.notes || undefined,
      nextFollowUpDate: application?.nextFollowUpDate 
        ? new Date(application.nextFollowUpDate).toISOString().slice(0, 16)
        : undefined,
      appliedDate: application?.appliedDate 
        ? new Date(application.appliedDate).toISOString().slice(0, 16)
        : undefined,
      applicationStage: application?.applicationStage || ApplicationStage.SAVED,
      applicationPriority: application?.applicationPriority || ApplicationPriority.MEDIUM,
      pipelineId: defaultPipelineId,
    });
    setErrors({});
  };

  const stageOptions = [
    { value: ApplicationStage.SAVED as string, label: "Saved" },
    { value: ApplicationStage.APPLIED as string, label: "Applied" },
    { value: ApplicationStage.INTERVIEW as string, label: "Interview" },
    { value: ApplicationStage.OFFER as string, label: "Offer" },
    { value: ApplicationStage.REJECTED as string, label: "Rejected" },
    { value: ApplicationStage.WITHDRAWN as string, label: "Withdrawn" },
  ];

  const priorityOptions = [
    { value: ApplicationPriority.HIGH as string, label: "High" },
    { value: ApplicationPriority.MEDIUM as string, label: "Medium" },
    { value: ApplicationPriority.LOW as string, label: "Low" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Form fields */}
      <div className="space-y-4">
        <Input
          type="text"
          id="companyName"
          label="Company Name"
          required
          value={formData.companyName}
          onChange={(e) => {
            setFormData({ ...formData, companyName: e.target.value });
            if (errors.companyName) setErrors({ ...errors, companyName: undefined });
          }}
          error={errors.companyName}
          placeholder="Enter company name"
        />

        <Input
          type="text"
          id="roleTitle"
          label="Role Title"
          required
          value={formData.roleTitle}
          onChange={(e) => {
            setFormData({ ...formData, roleTitle: e.target.value });
            if (errors.roleTitle) setErrors({ ...errors, roleTitle: undefined });
          }}
          error={errors.roleTitle}
          placeholder="Enter role title"
        />

        <Input
          type="url"
          id="jobUrl"
          label="Job URL"
          value={formData.jobUrl || ""}
          onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value || undefined })}
          placeholder="https://company.com/careers/job-id"
        />

        <Input
          type="text"
          id="location"
          label="Location"
          value={formData.location || ""}
          onChange={(e) => setFormData({ ...formData, location: e.target.value || undefined })}
          placeholder="Enter location"
        />

        <Input
          type="textarea"
          id="notes"
          label="Notes"
          value={formData.notes || ""}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value || undefined })}
          placeholder="Add notes"
          rows={4}
        />

        <Input
          type="datetime-local"
          id="nextFollowUpDate"
          label="Next Follow-up Date"
          value={formData.nextFollowUpDate || ""}
          onChange={(e) => setFormData({ ...formData, nextFollowUpDate: e.target.value || undefined })}
        />

        <Input
          type="datetime-local"
          id="appliedDate"
          label="Applied Date"
          value={formData.appliedDate || ""}
          onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value || undefined })}
        />

        <Input
          type="select"
          id="applicationStage"
          label="Application Stage"
          required
          value={formData.applicationStage}
          onChange={(e) => setFormData({ ...formData, applicationStage: e.target.value as ApplicationStage })}
          options={stageOptions}
          error={errors.applicationStage}
        />

        <Input
          type="select"
          id="applicationPriority"
          label="Application Priority"
          required
          value={formData.applicationPriority}
          onChange={(e) => setFormData({ ...formData, applicationPriority: e.target.value as ApplicationPriority })}
          options={priorityOptions}
          error={errors.applicationPriority}
        />

        <Input
          type="select"
          id="pipelineId"
          label="Pipeline"
          required
          value={formData.pipelineId || ""}
          onChange={(e) => {
            setFormData({ ...formData, pipelineId: e.target.value });
            if (errors.pipelineId) setErrors({ ...errors, pipelineId: undefined });
          }}
          options={[
            { value: "", label: "Select pipeline" },
            ...pipelines.map(p => ({ value: p.id, label: p.title }))
          ]}
          error={errors.pipelineId}
          disabled={!!pipelineIdFromUrl && !isEditMode} // Disable if pipelineId comes from URL
        />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-end">
        <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>
          Cancel
        </Button>

        <Button type="submit" variant="primary" disabled={loading}>
          <Save className="w-4 h-4 mr-2" />
          {loading ? "Saving..." : isEditMode ? "Update" : "Save"}
        </Button>

        <Button type="button" variant="ghost" onClick={handleReset} disabled={loading}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </form>
  );
};

export default JobApplicationForm;
