import React from 'react';
import { useSelector } from 'react-redux';
import { Pencil, Trash2 } from 'lucide-react';
import { selectLevels } from '../../../store/slices/gamificationSlice';

const LevelsTab = () => {
  const levels = useSelector(selectLevels);

  return (
    <div className="space-y-4">
      {/* Levels List */}
      <div className="space-y-3">
        {levels.map((level) => (
          <div
            key={level.id}
            className="flex items-center justify-between p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
          >
            <div>
              <h3 className="font-semibold text-gray-900">{level.name}</h3>
              <p className="text-sm text-gray-500">{level.pointRange}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 hover:bg-purple-50 rounded-lg transition-colors group"
              >
                <Pencil className="w-4 h-4 text-gray-500 group-hover:text-purple-600" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
              >
                <Trash2 className="w-4 h-4 text-gray-500 group-hover:text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Level Button */}
      <button
        type="button"
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-colors font-medium"
      >
        Add New Level
      </button>
    </div>
  );
};

export default LevelsTab;
