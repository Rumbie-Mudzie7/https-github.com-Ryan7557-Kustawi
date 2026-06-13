// src/pages/admin/AdminOrganizationProfile.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { adminApi } from "@/lib/adminApi";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2, XCircle, Zap, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminOrganizationProfile = () => {
  const { id } = useParams();
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrg = async () => {
    try {
      const data = await adminApi.getOrganization(Number(id));
      setOrg(data);
    } catch (error) {
      toast.error("Failed to load organization profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrg(); }, [id]);

  const updateStatus = async (newStatus: string) => {
    try {
      await adminApi.updateOrgStatus(Number(id), newStatus);
      toast.success(`Organization status updated to ${newStatus.replace('_', ' ')}!`);
      fetchOrg();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  if (loading) return <div className="text-center py-10">Loading profile...</div>;
  if (!org) return <div className="text-center py-10 text-red-500">Organization not found.</div>;

  const Field = ({ label, value }: { label: string, value: string }) => (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
      <p className="text-xs text-slate-500 uppercase font-semibold mb-1">{label}</p>
      <p className="text-slate-900 font-medium">{value || "N/A"}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/admin/organizations" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Organizations
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
              <Building2 className="w-7 h-7 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{org.institution_name}</h1>
              <p className="text-slate-500">{org.contact_person_full_name} • {org.contact_person_position}</p>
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
          <Field label="Institution Type" value={org.institution_type} />
          <Field label="Industry / Sector" value={org.industry_sector} />
          <Field label="Registration No." value={org.registration_number} />
          <Field label="Tax Number" value={org.tax_number} />
          <Field label="Email" value={org.email} />
          <Field label="Phone" value={org.phone} />
          <Field label="Physical Address" value={org.physical_address} />
          <Field label="City / Province" value={org.city_province_country} />
          <Field label="GPS Coordinates" value={org.gps_coordinates} />
          <Field label="Program Requested" value={org.program} />
          <Field label="Number of Trainees" value={org.number_of_trainees?.toString()} />
          <Field label="Current Status" value={org.status?.replace('_', ' ')} />
        </div>
        
        {org.additional_information && (
          <div className="mt-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Additional Information</p>
            <p className="text-slate-900">{org.additional_information}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrganizationProfile;