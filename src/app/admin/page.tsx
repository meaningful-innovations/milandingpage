'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  Box,
  Container,
  Text,
  VStack,
  Heading,
  Button,
  useToast,
  Center,
  Spinner,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  FormControl,
  FormLabel,
  Input,
  HStack,
  Flex,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Select,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Code,
} from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import NamespaceManager from '@/components/NamespaceManager';

interface Admin {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  company: {
    name: string;
  };
  department: {
    name: string;
  };
  createdAt: string;
}

interface ChatbotConfig {
  welcomeMessage: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
  };
  model: string;
  temperature: number;
  maxTokens: number;
}

interface Dept {
  id: string;
  name: string;
  company: {
    name: string;
  };
  createdAt: string;
  chatbotConfig?: {
    welcomeMessage?: string;
    theme?: {
      primaryColor?: string;
      secondaryColor?: string;
    };
    model?: string;
    temperature?: number;
    maxTokens?: number;
  };
}

export default function AdminPage() {
  const router = useRouter();
  const toast = useToast();
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
      router.push('/login');
    },
  });
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [departments, setDepartments] = useState<Dept[]>([]);
  const [loading, setLoading] = useState(true);
  const [newDepartmentName, setNewDepartmentName] = useState('');
  const [creatingDepartment, setCreatingDepartment] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tabIndex, setTabIndex] = useState(0);
  const [selectedDepartment, setSelectedDepartment] = useState<Dept | null>(null);
  const [chatbotConfig, setChatbotConfig] = useState<ChatbotConfig>({
    welcomeMessage: '',
    theme: {
      primaryColor: '#3182CE',
      secondaryColor: '#2C5282',
    },
    model: 'gpt-3.5-turbo',
    temperature: 0.7,
    maxTokens: 1000,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (session?.user?.userType === 'SuperAdmin') {
        try {
          await Promise.all([fetchAdmins(), fetchDepartments()]);
        } catch (error) {
          console.error('Error fetching data:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchData();
    }
  }, [session, status]);

  const fetchAdmins = async () => {
    try {
      const response = await fetch('/api/admins');
      if (!response.ok) {
        throw new Error('Failed to fetch admins');
      }
      const data = await response.json();
      setAdmins(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch department admins',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await fetch('/api/departments');
      if (!response.ok) {
        throw new Error('Failed to fetch departments');
      }
      const data = await response.json();
      setDepartments(data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch departments',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  const handleCreateDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingDepartment(true);

    try {
      const response = await fetch('/api/departments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newDepartmentName }),
      });

      if (!response.ok) {
        throw new Error('Failed to create department');
      }

      toast({
        title: 'Success',
        description: 'Department created successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      setNewDepartmentName('');
      await fetchDepartments();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create department',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setCreatingDepartment(false);
    }
  };

  const handleTabsChange = (index: number) => {
    setTabIndex(index);
  };

  const handleDepartmentSelect = (department: Dept) => {
    setSelectedDepartment(department);
    setChatbotConfig({
      welcomeMessage: department.chatbotConfig?.welcomeMessage || '',
      theme: {
        primaryColor: department.chatbotConfig?.theme?.primaryColor || '#3182CE',
        secondaryColor: department.chatbotConfig?.theme?.secondaryColor || '#2C5282',
      },
      model: department.chatbotConfig?.model || 'gpt-3.5-turbo',
      temperature: department.chatbotConfig?.temperature || 0.7,
      maxTokens: department.chatbotConfig?.maxTokens || 1000,
    });
  };

  const handleChatbotConfigSave = async () => {
    if (!selectedDepartment) return;

    try {
      const response = await fetch(`/api/departments/${selectedDepartment.id}/chatbot`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(chatbotConfig),
      });

      if (!response.ok) {
        throw new Error('Failed to save chatbot configuration');
      }

      toast({
        title: 'Success',
        description: 'Chatbot configuration saved successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // Update the departments list with new config
      const updatedDepartments = departments.map(dept => 
        dept.id === selectedDepartment.id 
          ? { ...dept, chatbotConfig } 
          : dept
      );
      setDepartments(updatedDepartments);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save chatbot configuration',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (!mounted) {
    return null;
  }

  if (status === 'loading' || loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor="gray.200" py={4}>
        <Container maxW="container.xl">
          <Flex justify="space-between" align="center">
            <Heading
              size="lg"
              bgGradient="linear(to-r, blue.400, blue.600)"
              bgClip="text"
              fontWeight="extrabold"
            >
              DocBot Admin
            </Heading>
            <Menu>
              <MenuButton
                as={Button}
                rightIcon={<ChevronDownIcon />}
                variant="ghost"
                size="lg"
              >
                <HStack spacing={3}>
                  <Avatar size="sm" name={session?.user?.email || ''} />
                  <Text>{session?.user?.email}</Text>
                </HStack>
              </MenuButton>
              <MenuList>
                <MenuItem onClick={() => signOut({ callbackUrl: '/login' })}>
                  Sign Out
                </MenuItem>
              </MenuList>
            </Menu>
          </Flex>
        </Container>
      </Box>

      <Container maxW="container.xl" py={8}>
        <VStack spacing={8} align="stretch">
          <Box>
            <Text fontSize="xl" fontWeight="medium" color="gray.600">
              Welcome back, {session?.user?.email}
            </Text>
            <Text color="gray.500">
              {session?.user?.userType} • {session?.user?.company}
              {session?.user?.department && ` • ${session?.user?.department}`}
            </Text>
          </Box>

          <Box bg="white" borderRadius="xl" boxShadow="sm" p={6}>
            <Tabs 
              variant="enclosed" 
              colorScheme="blue" 
              index={tabIndex}
              onChange={handleTabsChange}
            >
              <TabList>
                <Tab>Document Management</Tab>
                {session?.user?.userType === 'SuperAdmin' && (
                  <Tab>Departments</Tab>
                )}
                {session?.user?.userType === 'SuperAdmin' && (
                  <Tab>Department Admins</Tab>
                )}
                {session?.user?.userType !== 'SuperAdmin' && (
                  <Tab>FAQ Management</Tab>
                )}
              </TabList>

              <TabPanels>
                <TabPanel>
                  <NamespaceManager
                    userType={session?.user?.userType || ''}
                    departmentId={session?.user?.departmentId || ''}
                    namespaceType="General"
                  />
                </TabPanel>

                {session?.user?.userType === 'SuperAdmin' && (
                  <TabPanel>
                    <VStack spacing={6} align="stretch">
                      <form onSubmit={handleCreateDepartment}>
                        <HStack>
                          <FormControl>
                            <FormLabel>New Department</FormLabel>
                            <Input
                              value={newDepartmentName}
                              onChange={(e) => setNewDepartmentName(e.target.value)}
                              placeholder="Enter department name"
                            />
                          </FormControl>
                          <Button
                            type="submit"
                            colorScheme="blue"
                            isLoading={creatingDepartment}
                            mt={8}
                          >
                            Create Department
                          </Button>
                        </HStack>
                      </form>

                      <Box>
                        <Table variant="simple">
                          <Thead>
                            <Tr>
                              <Th>Name</Th>
                              <Th>Company</Th>
                              <Th>Created At</Th>
                              <Th>Actions</Th>
                            </Tr>
                          </Thead>
                          <Tbody>
                            {departments.map((department) => (
                              <Tr 
                                key={department.id}
                                cursor="pointer"
                                onClick={() => handleDepartmentSelect(department)}
                                bg={selectedDepartment?.id === department.id ? 'blue.50' : 'transparent'}
                                _hover={{ bg: 'gray.50' }}
                              >
                                <Td>{department.name}</Td>
                                <Td>{department.company.name}</Td>
                                <Td>{new Date(department.createdAt).toLocaleDateString()}</Td>
                                <Td>
                                  <Button
                                    size="sm"
                                    colorScheme="blue"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDepartmentSelect(department);
                                    }}
                                  >
                                    Configure Chatbot
                                  </Button>
                                </Td>
                              </Tr>
                            ))}
                          </Tbody>
                        </Table>
                      </Box>

                      {selectedDepartment && (
                        <Box mt={6} p={6} borderWidth={1} borderRadius="lg">
                          <VStack spacing={6} align="stretch">
                            <Heading size="md">Chatbot Configuration for {selectedDepartment.name}</Heading>
                            
                            <FormControl>
                              <FormLabel>Welcome Message</FormLabel>
                              <Input
                                value={chatbotConfig.welcomeMessage}
                                onChange={(e) => setChatbotConfig(prev => ({
                                  ...prev,
                                  welcomeMessage: e.target.value
                                }))}
                                placeholder="Enter welcome message"
                              />
                            </FormControl>

                            <FormControl>
                              <FormLabel>Primary Color</FormLabel>
                              <Input
                                type="color"
                                value={chatbotConfig.theme.primaryColor}
                                onChange={(e) => setChatbotConfig(prev => ({
                                  ...prev,
                                  theme: {
                                    ...prev.theme,
                                    primaryColor: e.target.value
                                  }
                                }))}
                              />
                            </FormControl>

                            <FormControl>
                              <FormLabel>Secondary Color</FormLabel>
                              <Input
                                type="color"
                                value={chatbotConfig.theme.secondaryColor}
                                onChange={(e) => setChatbotConfig(prev => ({
                                  ...prev,
                                  theme: {
                                    ...prev.theme,
                                    secondaryColor: e.target.value
                                  }
                                }))}
                              />
                            </FormControl>

                            <FormControl>
                              <FormLabel>Model</FormLabel>
                              <Select
                                value={chatbotConfig.model}
                                onChange={(e) => setChatbotConfig(prev => ({
                                  ...prev,
                                  model: e.target.value
                                }))}
                              >
                                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                                <option value="gpt-4">GPT-4</option>
                              </Select>
                            </FormControl>

                            <FormControl>
                              <FormLabel>Temperature</FormLabel>
                              <Slider
                                value={chatbotConfig.temperature}
                                min={0}
                                max={1}
                                step={0.1}
                                onChange={(val) => setChatbotConfig(prev => ({
                                  ...prev,
                                  temperature: val
                                }))}
                              >
                                <SliderTrack>
                                  <SliderFilledTrack />
                                </SliderTrack>
                                <SliderThumb />
                              </Slider>
                              <Text fontSize="sm" color="gray.500">
                                {chatbotConfig.temperature}
                              </Text>
                            </FormControl>

                            <FormControl>
                              <FormLabel>Max Tokens</FormLabel>
                              <NumberInput
                                value={chatbotConfig.maxTokens}
                                min={100}
                                max={4000}
                                onChange={(_, val) => setChatbotConfig(prev => ({
                                  ...prev,
                                  maxTokens: val
                                }))}
                              >
                                <NumberInputField />
                                <NumberInputStepper>
                                  <NumberIncrementStepper />
                                  <NumberDecrementStepper />
                                </NumberInputStepper>
                              </NumberInput>
                            </FormControl>

                            <Button
                              colorScheme="blue"
                              onClick={handleChatbotConfigSave}
                            >
                              Save Configuration
                            </Button>

                            <Box mt={4}>
                              <Heading size="md" mb={4}>Embed Code</Heading>
                              <Box p={4} bg="gray.50" borderRadius="md">
                                <Text mb={2} fontSize="sm" color="gray.600">
                                  Copy and paste this code into your website to embed the chatbot:
                                </Text>
                                <Code p={2} borderRadius="md" bg="white" display="block" whiteSpace="pre">
                                  {`<iframe
  src="${process.env.NEXT_PUBLIC_CHATBOT_URL}/embed/${selectedDepartment.id}"
  width="100%"
  height="600px"
  frameborder="0"
></iframe>`}
                                </Code>
                                <Button
                                  size="sm"
                                  mt={2}
                                  onClick={() => {
                                    navigator.clipboard.writeText(`<iframe
  src="${process.env.NEXT_PUBLIC_CHATBOT_URL}/embed/${selectedDepartment.id}"
  width="100%"
  height="600px"
  frameborder="0"
></iframe>`);
                                    toast({
                                      title: "Copied!",
                                      description: "Embed code copied to clipboard",
                                      status: "success",
                                      duration: 2000,
                                      isClosable: true,
                                    });
                                  }}
                                >
                                  Copy Code
                                </Button>
                              </Box>
                            </Box>
                          </VStack>
                        </Box>
                      )}
                    </VStack>
                  </TabPanel>
                )}

                {session?.user?.userType === 'SuperAdmin' && (
                  <TabPanel>
                    <VStack spacing={6} align="stretch">
                      <Table variant="simple">
                        <Thead>
                          <Tr>
                            <Th>Name</Th>
                            <Th>Email</Th>
                            <Th>Company</Th>
                            <Th>Department</Th>
                            <Th>Created At</Th>
                          </Tr>
                        </Thead>
                        <Tbody>
                          {admins.map((admin) => (
                            <Tr key={admin.id}>
                              <Td>
                                {admin.firstName} {admin.lastName}
                              </Td>
                              <Td>{admin.email}</Td>
                              <Td>{admin.company.name}</Td>
                              <Td>{admin.department.name}</Td>
                              <Td>
                                {new Date(admin.createdAt).toLocaleDateString()}
                              </Td>
                            </Tr>
                          ))}
                        </Tbody>
                      </Table>
                    </VStack>
                  </TabPanel>
                )}

                {session?.user?.userType !== 'SuperAdmin' && (
                  <TabPanel>
                    <Text>FAQ Management content will go here</Text>
                  </TabPanel>
                )}
              </TabPanels>
            </Tabs>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
} 