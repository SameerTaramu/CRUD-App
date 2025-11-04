import { X } from "lucide-react"
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux"
import { updateRecord, addRecord } from "../app/slice";
import toast from "react-hot-toast";
function RecordM( { isOpen, onClose, currentRecord }){

    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: "",
        email:"",
        phone:"",
        position:"",
    });

    useEffect (() => {
        if(currentRecord){
            setFormData({
                name: currentRecord.name,
                email: currentRecord.email,
                phone: currentRecord.phone,
                position: currentRecord.position,
            });
        } else {
            setFormData({
                name: "", 
                email:"",
                phone:"",
                position:""
            })
        }
    }, [currentRecord]);

    const handleSubmit = () => {
        if(!formData.name.trim() || !formData.email.trim()){
            toast.error("name and email is required!");
            return;
        }

        if(currentRecord){
            dispatch(updateRecord({id: currentRecord.id, data: formData}));
        }else{
            dispatch(addRecord(formData));
            toast.success("Record added successfully");
        }
        onClose();
    };
    if (!isOpen) return null;
    return(
          <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">Register New Record</h2>
                    <button className="text-gray-400 hover:text-gray-600 transition-all" onClick={onClose}>
                        <X size={24}/>
                    </button>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                        placeholder="Enter name" className="w-full px-4 py-2 border border-gray-300
                        rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "                            
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                        <input type="text" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} 
                        placeholder="Enter email" className="w-full px-4 py-2 border border-gray-300
                        rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "                            
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value
                        })} placeholder="Enter phone number" className="w-full px-4 py-2 border border-gray-300
                        rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "                            
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                        <input type="text" value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})}
                         placeholder="Enter your position" className="w-full px-4 py-2 border border-gray-300
                        rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "                            
                        />
                    </div>
                </div>
                <div className="flex gap-3 border-t p-6 border-gray-200">
                    <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg
                    hover:bg-gray-50 transition-all font-medium" onClick={onClose}>Cancel</button>
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white border border-gray-300 rounded-lg
                     transition-all font-medium" onClick={handleSubmit}>{ currentRecord ? "update" : "Register" }</button>
                </div>
            </div>
          </div>
    )
}
export default RecordM