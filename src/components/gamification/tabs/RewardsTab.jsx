import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import { selectRewards, openCreateRewardModal } from '../../../store/slices/gamificationSlice';

const RewardsTab = () => {
  const dispatch = useDispatch();
  const rewards = useSelector(selectRewards);

  const getEventDisplay = (reward) => {
    switch (reward.eventType) {
      case 'CROSS_SALES':
        return `Cross $${reward.eventConfig.salesAmount} in sales`;
      case 'POST_FREQUENCY':
        return `Posts ${reward.eventConfig.postCount} times every ${reward.eventConfig.duration}`;
      case 'IS_ONBOARDED':
        return 'Is Onboarded';
      default:
        return '';
    }
  };

  const getRewardDisplay = (reward) => {
    switch (reward.rewardType) {
      case 'FLAT_BONUS':
        return `Flat $${reward.rewardConfig.bonusAmount} Bonus`;
      case 'COMMISSION_TIER':
        return `Upgrade to ${reward.rewardConfig.tierName}`;
      default:
        return '';
    }
  };

  const getTimeBoundDisplay = (reward) => {
    if (!reward.isTimeBound || !reward.endDate) return '';
    const date = new Date(reward.endDate);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return ` (Ends: ${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()})`;
  };

  return (
    <div className="space-y-4">
      {/* Rewards List */}
      {rewards.length > 0 && (
        <div className="space-y-3">
          {rewards.map((reward) => (
            <div
              key={reward.id}
              className="p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{getEventDisplay(reward)}</h3>
                  <p className="text-sm text-purple-600 mt-1">
                    → {getRewardDisplay(reward)}
                    <span className="text-gray-500">{getTimeBoundDisplay(reward)}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Reward Button */}
      <button
        type="button"
        onClick={() => dispatch(openCreateRewardModal())}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-colors font-medium flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add New Reward
      </button>
    </div>
  );
};

export default RewardsTab;
