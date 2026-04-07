import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Modal from '../ui/Modal';
import { Button } from '../ui/button';
import LevelsTab from './tabs/LevelsTab';
import RewardsTab from './tabs/RewardsTab';
import {
  selectConfigModalOpen,
  selectActiveTab,
  closeConfigModal,
  setActiveTab,
} from '../../store/slices/gamificationSlice';

const GamificationConfigModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectConfigModalOpen);
  const activeTab = useSelector(selectActiveTab);

  const handleClose = () => {
    dispatch(closeConfigModal());
  };

  const handleSave = () => {
    // Save configuration logic here
    dispatch(closeConfigModal());
  };

  const tabs = [
    { id: 'levels', label: 'Levels' },
    { id: 'rewards', label: 'Rewards' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Gamification Configuration"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Configuration
          </Button>
        </>
      }
    >
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => dispatch(setActiveTab(tab.id))}
            className={`
              px-6 py-3 font-medium transition-colors relative
              ${activeTab === tab.id
                ? 'text-purple-600'
                : 'text-gray-600 hover:text-gray-900'
              }
            `}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'levels' && <LevelsTab />}
        {activeTab === 'rewards' && <RewardsTab />}
      </div>
    </Modal>
  );
};

export default GamificationConfigModal;
