import {
  Button,
  Card,
  CardBody,
  CardHeader,
  FormControl,
  FormLabel,
  Heading,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useToast,
} from "@chakra-ui/react"
import { ethers } from "ethers"
import { SubmitHandler, useForm } from "react-hook-form"
import { useWeb3 } from "../../shared/contexts"

type DepositForm = {
  amount: string
}

export const Deposit = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<DepositForm>()
  const { contract, isOwner, account } = useWeb3()
  const toast = useToast()

  const onSubmit: SubmitHandler<DepositForm> = async ({ amount }) => {
    if (!contract) {
      toast({
        title: "Error",
        description: "Contract not connected",
        status: "error",
        duration: 3000,
        isClosable: true,
      })
      return
    }

    if (!isOwner) {
      toast({
        title: "Unauthorized",
        description: "Only the contract owner can deposit.",
        status: "warning",
        duration: 4000,
        isClosable: true,
      })
      return
    }

    try {
      const amountWei = ethers.parseEther(amount)
      const tx = await contract.deposit({ value: amountWei })
      
      toast({
        title: "Transaction sent",
        description: "Waiting for confirmation...",
        status: "info",
        duration: 3000,
        isClosable: true,
      })

      await tx.wait()
      
      toast({
        title: "Success",
        description: `Deposited ${amount} XRP successfully!`,
        status: "success",
        duration: 5000,
        isClosable: true,
      })
    } catch (error) {
      console.error("Deposit error:", error)
      toast({
        title: "Error",
        description: "Failed to deposit. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Deposit</Heading>
        <Text>Credit your account with some XRP</Text>
      </CardHeader>
      <CardBody>
        <Image
          borderRadius="2xl"
          maxW="400px"
          src="https://images.unsplash.com/photo-1607863680151-1da3e60691bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80"
          alt="Deposit"
        />

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormControl mt="8">
            <FormLabel>Amount</FormLabel>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <Text>XRP</Text>
              </InputLeftElement>
              <Input 
                {...register("amount", { 
                  required: "Amount is required",
                  min: { value: 0.001, message: "Minimum amount is 0.001 XRP" }
                })} 
                type="number" 
                step=".01" 
              />
            </InputGroup>
            <Text mt="2" fontSize="xs" color="gray.500">Connected: {account}</Text>
            <Button 
              mt="2" 
              size="sm" 
              type="submit"
              isLoading={isSubmitting}
              loadingText="Depositing..."
            >
              Deposit
            </Button>
          </FormControl>
        </form>
      </CardBody>
    </Card>
  )
}