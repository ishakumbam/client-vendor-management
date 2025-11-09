import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api';

export default function OnboardingDetail() {
  const { id } = useParams();
  const [onboarding, setOnboarding] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchOnboarding(id);
    }
  }, [id]);

  const fetchOnboarding = async (onboardingId: string) => {
    try {
      const response = await api.get(`/onboardings/${onboardingId}`);
      setOnboarding(response.data.onboarding);
    } catch (error) {
      console.error('Failed to fetch onboarding:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!onboarding) {
    return <div>Onboarding not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          {onboarding.vendor.name} - Onboarding
        </h1>
        <p className="text-gray-600 mt-1">Onboarding ID: {onboarding.id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Tasks</h2>
            <div className="space-y-4">
              {onboarding.tasks?.map((task: any) => (
                <div
                  key={task.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-cyan-500 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-800">{task.title}</h3>
                    <span className="text-sm text-gray-500">{task.status}</span>
                  </div>
                  <p className="text-sm text-gray-600">{task.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Documents</h2>
            <div className="space-y-4">
              {onboarding.documents?.map((doc: any) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between border border-gray-200 rounded-lg p-4"
                >
                  <div>
                    <p className="font-medium text-gray-800">{doc.fileName}</p>
                    <p className="text-sm text-gray-500">{doc.type}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      doc.verified
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {doc.verified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Status</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Current Status</p>
                <p className="text-lg font-medium text-gray-800">{onboarding.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-cyan-600 h-2 rounded-full"
                    style={{ width: `${onboarding.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{onboarding.progress}%</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Vendor Info</h2>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-gray-600">Name:</span>{' '}
                <span className="font-medium">{onboarding.vendor.name}</span>
              </p>
              <p>
                <span className="text-gray-600">Email:</span>{' '}
                <span className="font-medium">{onboarding.vendor.email}</span>
              </p>
              <p>
                <span className="text-gray-600">Risk Score:</span>{' '}
                <span className="font-medium">{onboarding.vendor.riskScore}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

