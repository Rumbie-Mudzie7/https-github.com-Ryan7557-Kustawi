// src/pages/admin/AdminStudentProfile.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { adminApi } from "@/lib/adminApi";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2, XCircle, Zap, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminStudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchStudent = async () => {
    try {
      const data = await adminApi.getStudent(Number(id));
      setStudent(data);
    } catch (error) {
      toast.error("Failed to load student profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudent(); }, [id]);

  const updateStatus = async (newStatus: string) => {
    try {
      await adminApi.updateStudentStatus(Number(id), newStatus);
      toast.success(`Student status updated to ${newStatus.replace('_', ' ')}!`);
      fetchStudent(); // Refresh data
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  if (loading) return <div className="text-center py-10">Loading profile...</div>;
  if (!student) return <div className="text-center py-10 text-red-500">Student not found.</div>;

  // Helper to render fields nicely
  const Field = ({ label, value }: { label: string, value: string }) => (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
      <p className="text-xs text-slate-500 uppercase font-semibold mb-1">{label}</p>
      <p className="text-slate-900 font-medium">{value || "N/A"}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/admin/students" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Students
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{student.full_name} {student.last_name}</h1>
              <p className="text-slate-500">{student.email}</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button onClick={() => updateStatus('accepted')} className="bg-green-600 hover:bg-green-700 text-white">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Accept
            </Button>
            <Button onClick={() => updateStatus('rejected')} variant="destructive">
              <XCircle className="w-4 h-4 mr-2" /> Reject
            </Button>
            <Button onClick={() => updateStatus('activated')} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Zap className="w-4 h-4 mr-2" /> Activate
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Field label="Program" value={student.program} />
          <Field label="Mode of Study" value={student.mode_of_study} />
          <Field label="Phone" value={student.phone} />
          <Field label="Nationality" value={student.nationality} />
          <Field label="ID / Passport" value={student.id_passport_number} />
          <Field label="Date of Birth" value={student.date_of_birth} />
          <Field label="Gender" value={student.gender} />
          <Field label="Race" value={student.race} />
          <Field label="Home Address" value={student.home_address} />
          <Field label="Qualification" value={student.qualification} />
          <Field label="Institution" value={student.institution} />
          <Field label="Year Completed" value={student.year_completed} />
          <Field label="Overall Result" value={student.overall_result} />
          <Field label="Employer" value={student.employer} />
          <Field label="Position" value={student.position} />
          <Field label="Current Status" value={student.status?.replace('_', ' ')} />
        </div>
        
        {student.additional_information && (
          <div className="mt-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Additional Information</p>
            <p className="text-slate-900">{student.additional_information}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminStudentProfile;