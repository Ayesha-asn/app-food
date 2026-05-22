import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, ChefHat, Bike, PackageOpen } from 'lucide-react';

const steps = [
  { id: 'pending', label: 'Order Placed', icon: PackageOpen },
  { id: 'accepted', label: 'Preparing', icon: ChefHat },
  { id: 'completed', label: 'Ready / Delivered', icon: CheckCircle2 }
];

const OrderStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrder = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/orders/${id}`);
      if (!response.ok) {
        throw new Error('Order not found');
      }
      const data = await response.json();
      setOrder(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 5000); // poll every 5s
    return () => clearInterval(interval);
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-brand-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center max-w-md w-full">
          <p className="text-red-500 font-semibold">{error || "Failed to load order"}</p>
          <button 
            onClick={() => navigate('/customer-dashboard')}
            className="mt-6 text-brand-500 hover:text-brand-600 font-medium cursor-pointer"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentStepIndex = steps.findIndex(s => s.id === order.status) !== -1 ? steps.findIndex(s => s.id === order.status) : 0;
  
  // Calculate a fake estimated time just for the UI
  let eta = "15-20 min";
  if (order.status === 'accepted') eta = "5-10 min";
  if (order.status === 'completed') eta = "Arrived";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <button 
              onClick={() => navigate('/customer-dashboard')}
              className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer mr-4"
            >
              <ArrowLeft size={24} />
            </button>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Track Order
            </span>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Tracker Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6 p-6 sm:p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Order #{order.id}</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {order.status === 'completed' ? 'Order Delivered!' : 'Arriving Soon'}
              </h2>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-sm text-gray-500 font-medium mb-1">Estimated Time</p>
              <div className="flex items-center gap-1.5 text-brand-600 bg-brand-50 px-3 py-1.5 rounded-lg font-bold">
                <Clock size={16} />
                <span>{eta}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative mb-12 mt-4 px-4 sm:px-8">
            <div className="absolute top-1/2 left-4 sm:left-8 right-4 sm:right-8 h-1 bg-gray-100 -translate-y-1/2 rounded-full"></div>
            <div 
              className="absolute top-1/2 left-4 sm:left-8 h-1 bg-brand-500 -translate-y-1/2 rounded-full transition-all duration-700 ease-in-out"
              style={{ width: \`calc(${(currentStepIndex / (steps.length - 1)) * 100}% - 2rem)\` }}
            ></div>
            
            <div className="relative flex justify-between">
              {steps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isActive = index === currentStepIndex;
                const StepIcon = step.icon;
                
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <div 
                      className={\`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center z-10 transition-all duration-500 \${
                        isCompleted ? 'bg-brand-500 text-white shadow-md shadow-brand-200 scale-110' : 'bg-gray-100 text-gray-400'
                      }\`}
                    >
                      <StepIcon size={20} className={isActive ? 'animate-pulse' : ''} />
                    </div>
                    <span className={\`mt-3 text-xs sm:text-sm font-bold absolute -bottom-8 whitespace-nowrap transition-colors \${
                      isCompleted ? 'text-gray-900' : 'text-gray-400'
                    }\`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 sm:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Order Details</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm shrink-0">
                  <PackageOpen size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 leading-snug">{order.items_summary}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <div className="flex justify-between items-center text-lg">
                <span className="font-medium text-gray-500">Total Paid</span>
                <span className="font-bold text-gray-900">\${order.total_amount}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderStatus;
