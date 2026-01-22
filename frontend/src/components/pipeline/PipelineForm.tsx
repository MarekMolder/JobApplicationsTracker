import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { Input, Button } from "../common";
import type { PipelineFormData } from "../../types/pipeline.types";

type Props = {
  onClose?: () => void;
  pipeline?: { id: string; title: string; description: string }; // For edit mode
  onCreate?: (data: PipelineFormData) => Promise<void>;
  onUpdate?: (id: string, data: PipelineFormData) => Promise<void>;
};

const PipelineForm = ({ onClose, pipeline, onCreate, onUpdate }: Props) => {
  const isEditMode = !!pipeline;

  const [formData, setFormData] = useState<PipelineFormData>({
    id: pipeline?.id,
    title: pipeline?.title || "",
    description: pipeline?.description || "",
  });

  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: { title?: string; description?: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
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
      setLoading(true);
      if (isEditMode && pipeline && onUpdate) {
        await onUpdate(pipeline.id, formData);
      } else if (onCreate) {
        await onCreate(formData);
      }
      onClose?.();
    } catch (error: any) {
      console.error("Failed to save pipeline:", error);
      alert(error.message || "Failed to save pipeline. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      id: pipeline?.id,
      title: pipeline?.title || "",
      description: pipeline?.description || "",
    });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Form fields */}
      <div className="space-y-4">
        <Input
          type="text"
          id="title"
          label="Title"
          required
          value={formData.title}
          onChange={(e) => {
            setFormData({ ...formData, title: e.target.value });
            if (errors.title) setErrors({ ...errors, title: undefined });
          }}
          error={errors.title}
          placeholder="Enter pipeline title"
        />

        <Input
          type="textarea"
          id="description"
          label="Description"
          required
          value={formData.description}
          onChange={(e) => {
            setFormData({ ...formData, description: e.target.value });
            if (errors.description) setErrors({ ...errors, description: undefined });
          }}
          error={errors.description}
          placeholder="Enter pipeline description"
          rows={4}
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

export default PipelineForm;
