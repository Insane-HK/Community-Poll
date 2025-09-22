import React, { useState, useEffect } from 'react';
import { Vote, Plus, Clock, Users, BarChart3, Wallet, AlertCircle, CheckCircle } from 'lucide-react';

// TODO: Replace with your deployed contract address
const CONTRACT_ADDRESS = "0x3Dc9a0014Db1C85Bcb33843267c0Fb85ddb04379";

// TODO: Replace with your contract ABI from Remix
const CONTRACT_ABI = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_question",
				"type": "string"
			},
			{
				"internalType": "string[]",
				"name": "_options",
				"type": "string[]"
			},
			{
				"internalType": "uint256",
				"name": "_durationInHours",
				"type": "uint256"
			}
		],
		"name": "createPoll",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_pollId",
				"type": "uint256"
			}
		],
		"name": "endPoll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "pollId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "creator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "question",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			}
		],
		"name": "PollCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "pollId",
				"type": "uint256"
			}
		],
		"name": "PollEnded",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_pollId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_optionIndex",
				"type": "uint256"
			}
		],
		"name": "vote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "pollId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "voter",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "optionIndex",
				"type": "uint256"
			}
		],
		"name": "VoteCast",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "getAllActivePolls",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getPollCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_pollId",
				"type": "uint256"
			}
		],
		"name": "getPollDetails",
		"outputs": [
			{
				"internalType": "string",
				"name": "question",
				"type": "string"
			},
			{
				"internalType": "string[]",
				"name": "options",
				"type": "string[]"
			},
			{
				"internalType": "uint256[]",
				"name": "votes",
				"type": "uint256[]"
			},
			{
				"internalType": "address",
				"name": "creator",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isActive",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "totalVotes",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getUserPolls",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_pollId",
				"type": "uint256"
			}
		],
		"name": "hasUserVoted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MAX_OPTIONS",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MAX_POLL_DURATION",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MIN_POLL_DURATION",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "pollCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "polls",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "question",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "creator",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isActive",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userPolls",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userVoted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

const CommunityPolls = () => {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Create poll form
  const [newPoll, setNewPoll] = useState({
    question: '',
    options: ['', ''],
    duration: 24
  });
  
  const [activeTab, setActiveTab] = useState('polls');

  useEffect(() => {
    if (window.ethereum) {
      checkIfWalletIsConnected();
    }
  }, []);

  useEffect(() => {
    if (contract) {
      loadPolls();
    }
  }, [contract]);

  const checkIfWalletIsConnected = async () => {
    try {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        connectWallet();
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error);
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        showMessage('Please install MetaMask!', 'error');
        return;
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const account = accounts[0];
      setAccount(account);

      const provider = new window.ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contractInstance = new window.ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      setContract(contractInstance);
      showMessage('Wallet connected successfully!', 'success');
    } catch (error) {
      console.error('Error connecting wallet:', error);
      showMessage('Failed to connect wallet', 'error');
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const loadPolls = async () => {
    try {
      setLoading(true);
      const pollCount = await contract.getPollCount();
      const pollsData = [];

      for (let i = 0; i < pollCount; i++) {
        try {
          const pollDetails = await contract.getPollDetails(i);
          pollsData.push({
            id: i,
            question: pollDetails.question,
            options: pollDetails.options,
            votes: pollDetails.votes.map(v => v.toNumber()),
            creator: pollDetails.creator,
            createdAt: new Date(pollDetails.createdAt.toNumber() * 1000),
            endTime: new Date(pollDetails.endTime.toNumber() * 1000),
            isActive: pollDetails.isActive,
            totalVotes: pollDetails.totalVotes.toNumber()
          });
        } catch (error) {
          console.error(`Error loading poll ${i}:`, error);
        }
      }

      setPolls(pollsData.reverse());
    } catch (error) {
      console.error('Error loading polls:', error);
      showMessage('Failed to load polls', 'error');
    } finally {
      setLoading(false);
    }
  };

  const createPoll = async () => {
    if (!contract) {
      showMessage('Please connect your wallet first', 'error');
      return;
    }

    if (!newPoll.question.trim()) {
      showMessage('Please enter a question', 'error');
      return;
    }

    const validOptions = newPoll.options.filter(option => option.trim() !== '');
    if (validOptions.length < 2) {
      showMessage('Please provide at least 2 options', 'error');
      return;
    }

    try {
      setLoading(true);
      const tx = await contract.createPoll(
        newPoll.question,
        validOptions,
        newPoll.duration
      );
      
      showMessage('Creating poll...', 'info');
      await tx.wait();
      
      showMessage('Poll created successfully!', 'success');
      setNewPoll({ question: '', options: ['', ''], duration: 24 });
      loadPolls();
    } catch (error) {
      console.error('Error creating poll:', error);
      showMessage('Failed to create poll', 'error');
    } finally {
      setLoading(false);
    }
  };

  const vote = async (pollId, optionIndex) => {
    if (!contract) {
      showMessage('Please connect your wallet first', 'error');
      return;
    }

    try {
      setLoading(true);
      const hasVoted = await contract.hasUserVoted(account, pollId);
      
      if (hasVoted) {
        showMessage('You have already voted on this poll', 'error');
        return;
      }

      const tx = await contract.vote(pollId, optionIndex);
      showMessage('Submitting vote...', 'info');
      await tx.wait();
      
      showMessage('Vote submitted successfully!', 'success');
      loadPolls();
    } catch (error) {
      console.error('Error voting:', error);
      if (error.reason) {
        showMessage(error.reason, 'error');
      } else {
        showMessage('Failed to submit vote', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const addOption = () => {
    if (newPoll.options.length < 10) {
      setNewPoll({ ...newPoll, options: [...newPoll.options, ''] });
    }
  };

  const removeOption = (index) => {
    if (newPoll.options.length > 2) {
      const updatedOptions = newPoll.options.filter((_, i) => i !== index);
      setNewPoll({ ...newPoll, options: updatedOptions });
    }
  };

  const updateOption = (index, value) => {
    const updatedOptions = [...newPoll.options];
    updatedOptions[index] = value;
    setNewPoll({ ...newPoll, options: updatedOptions });
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getTimeRemaining = (endTime) => {
    const now = new Date();
    const timeLeft = endTime - now;
    
    if (timeLeft <= 0) return 'Ended';
    
    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ${hours % 24}h remaining`;
    return `${hours}h remaining`;
  };

  const calculatePercentage = (votes, totalVotes) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl">
                <Vote className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Community Polls</h1>
                <p className="text-gray-600">Decentralized voting platform</p>
              </div>
            </div>
            
            {!account ? (
              <button
                onClick={connectWallet}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
              >
                <Wallet className="h-5 w-5" />
                Connect Wallet
              </button>
            ) : (
              <div className="text-right">
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Connected
                  </div>
                  <div className="text-sm font-mono">{formatAddress(account)}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`p-4 rounded-xl mb-6 flex items-center gap-2 ${
            message.type === 'success' ? 'bg-green-100 text-green-700' :
            message.type === 'error' ? 'bg-red-100 text-red-700' :
            'bg-blue-100 text-blue-700'
          }`}>
            <AlertCircle className="h-5 w-5" />
            {message.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-xl mb-8">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('polls')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 ${
                activeTab === 'polls'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <BarChart3 className="h-5 w-5" />
                All Polls
              </div>
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 ${
                activeTab === 'create'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Plus className="h-5 w-5" />
                Create Poll
              </div>
            </button>
          </div>

          <div className="p-6">
            {/* Create Poll Tab */}
            {activeTab === 'create' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poll Question
                  </label>
                  <input
                    type="text"
                    value={newPoll.question}
                    onChange={(e) => setNewPoll({ ...newPoll, question: e.target.value })}
                    placeholder="What would you like to ask the community?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poll Options
                  </label>
                  {newPoll.options.map((option, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      {newPoll.options.length > 2 && (
                        <button
                          onClick={() => removeOption(index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                  {newPoll.options.length < 10 && (
                    <button
                      onClick={addOption}
                      className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                    >
                      + Add Option
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (hours)
                  </label>
                  <select
                    value={newPoll.duration}
                    onChange={(e) => setNewPoll({ ...newPoll, duration: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value={1}>1 hour</option>
                    <option value={6}>6 hours</option>
                    <option value={12}>12 hours</option>
                    <option value={24}>1 day</option>
                    <option value={72}>3 days</option>
                    <option value={168}>1 week</option>
                  </select>
                </div>

                <button
                  onClick={createPoll}
                  disabled={loading || !account}
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {loading ? 'Creating Poll...' : 'Create Poll'}
                </button>
              </div>
            )}

            {/* Polls List Tab */}
            {activeTab === 'polls' && (
              <div className="space-y-6">
                {loading && polls.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading polls...</p>
                  </div>
                ) : polls.length === 0 ? (
                  <div className="text-center py-12">
                    <Vote className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-gray-600 mb-2">No polls yet</h3>
                    <p className="text-gray-500">Be the first to create a poll!</p>
                  </div>
                ) : (
                  polls.map((poll) => (
                    <div key={poll.id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">{poll.question}</h3>
                        <div className="text-right">
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            poll.isActive && new Date() < poll.endTime
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {poll.isActive && new Date() < poll.endTime ? 'Active' : 'Ended'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {poll.totalVotes} votes
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {getTimeRemaining(poll.endTime)}
                        </div>
                        <div>
                          By {formatAddress(poll.creator)}
                        </div>
                      </div>

                      <div className="space-y-3">
                        {poll.options.map((option, index) => (
                          <div key={index} className="bg-white rounded-lg p-4">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-gray-800">{option}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">
                                  {poll.votes[index]} votes ({calculatePercentage(poll.votes[index], poll.totalVotes)}%)
                                </span>
                                {poll.isActive && new Date() < poll.endTime && account && (
                                  <button
                                    onClick={() => vote(poll.id, index)}
                                    disabled={loading}
                                    className="bg-purple-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-purple-600 disabled:opacity-50 transition-colors"
                                  >
                                    Vote
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${calculatePercentage(poll.votes[index], poll.totalVotes)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        {/* <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="text-sm text-yellow-700">
              <strong>Setup Instructions:</strong>
              <ol className="list-decimal list-inside mt-2 space-y-1">
                <li>Deploy the CommunityPolls.sol contract in Remix</li>
                <li>Copy the deployed contract address and replace CONTRACT_ADDRESS</li>
                <li>Copy the ABI from Remix and replace CONTRACT_ABI</li>
                <li>Make sure you have MetaMask installed and connected to the same network</li>
              </ol>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default CommunityPolls;