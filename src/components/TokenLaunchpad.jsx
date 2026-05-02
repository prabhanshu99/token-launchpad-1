// import { createInitializeMint2Instruction, getMinimumBalanceForRentExemptMint, MINT_SIZE, TOKEN_PROGRAM_ID } from "@solana/spl-token";
// import { useConnection, useWallet } from "@solana/wallet-adapter-react";
// import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";

// export function TokenLaunchpad(){

//     const wallet = useWallet();
//     const { connection } = useConnection();

//     async function createToken(){
//         const name = document.getElementById("name").value;
//         const symbol = document.getElementById("symbol").value;
//         const imgurl = document.getElementById("imgurl").value;
//         const supply = document.getElementById("supply").value;

//         const mintKeypair = Keypair.generate();
//         const lamports = await getMinimumBalanceForRentExemptMint(connection);
//         const transaction = new Transaction().add(
//             SystemProgram.createAccount({
//                 fromPubkey: wallet.publicKey,
//                 newAccountPubkey: mintKeypair.publicKey,
//                 space: MINT_SIZE,
//                 lamports,
//                 programId: TOKEN_PROGRAM_ID,
//             }),
//             createInitializeMint2Instruction(mintKeypair.publicKey, 9, wallet.publicKey, wallet.publicKey, TOKEN_PROGRAM_ID)
//         );

//         const recentBlockhash = await connection.getLatestBlockhash();
//         transaction.recentBlockhash=recentBlockhash.blockhash;
//         transaction.feePayer=wallet.publicKey;

//         transaction.partialSign(mintKeypair);
//         let response = wallet.sendTransaction(transaction,connection);
//         console.log(response);

//     }

//     return <div className="">
//         <h1>Token Launchpad</h1><br/><br/>
//         <input id="name" type="text" placeholder="name"></input><br/><br/>
//         <input id="symbol" type="text" placeholder="symbol"></input><br/><br/>
//         <input id="imgurl" type="text" placeholder="image url"></input><br/><br/>
//         <input id="supply" type="text" placeholder="initial supply"></input><br/><br/>
//         <button onClick={createToken}>create a token</button>
//     </div>
// }

// import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";
// import { useConnection, useWallet } from '@solana/wallet-adapter-react';
// import { MINT_SIZE, TOKEN_2022_PROGRAM_ID, createMintToInstruction, createAssociatedTokenAccountInstruction, getMintLen, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, TYPE_SIZE, LENGTH_SIZE, ExtensionType, mintTo, getOrCreateAssociatedTokenAccount, getAssociatedTokenAddressSync } from "@solana/spl-token"
// import { createInitializeInstruction, pack } from '@solana/spl-token-metadata';


// export function TokenLaunchpad() {
//     const { connection } = useConnection();
//     const wallet = useWallet();

//     async function createToken() {
//         const mintKeypair = Keypair.generate();
//         const metadata = {
//             mint: mintKeypair.publicKey,
//             name: document.getElementById("name").value,
//             symbol: document.getElementById("smb").value,
//             uri: 'https://cdn.100xdevs.com/metadata.json',
//             additionalMetadata: [],
//         };

//         const mintLen = getMintLen([ExtensionType.MetadataPointer]);
//         const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;

//         const lamports = await connection.getMinimumBalanceForRentExemption(mintLen + metadataLen);

//         const transaction = new Transaction().add(
//             SystemProgram.createAccount({
//                 fromPubkey: wallet.publicKey,
//                 newAccountPubkey: mintKeypair.publicKey,
//                 space: mintLen,
//                 lamports,
//                 programId: TOKEN_2022_PROGRAM_ID,
//             }),
//             createInitializeMetadataPointerInstruction(mintKeypair.publicKey, wallet.publicKey, mintKeypair.publicKey, TOKEN_2022_PROGRAM_ID),
//             createInitializeMintInstruction(mintKeypair.publicKey, 9, wallet.publicKey, null, TOKEN_2022_PROGRAM_ID),
//             createInitializeInstruction({
//                 programId: TOKEN_2022_PROGRAM_ID,
//                 mint: mintKeypair.publicKey,
//                 metadata: mintKeypair.publicKey,
//                 name: metadata.name,
//                 symbol: metadata.symbol,
//                 uri: metadata.uri,
//                 mintAuthority: wallet.publicKey,
//                 updateAuthority: wallet.publicKey,
//             }),
//         );
            
//         transaction.feePayer = wallet.publicKey;
//         transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
//         transaction.partialSign(mintKeypair);

//         await wallet.sendTransaction(transaction, connection);

//         console.log(`Token mint created at ${mintKeypair.publicKey.toBase58()}`);
//         const associatedToken = getAssociatedTokenAddressSync(
//             mintKeypair.publicKey,
//             wallet.publicKey,
//             false,
//             TOKEN_2022_PROGRAM_ID,
//         );

//         console.log(associatedToken.toBase58());

//         const transaction2 = new Transaction().add(
//             createAssociatedTokenAccountInstruction(
//                 wallet.publicKey,
//                 associatedToken,
//                 wallet.publicKey,
//                 mintKeypair.publicKey,
//                 TOKEN_2022_PROGRAM_ID,
//             ),
//         );

//         await wallet.sendTransaction(transaction2, connection);

//         const transaction3 = new Transaction().add(
//             createMintToInstruction(mintKeypair.publicKey, associatedToken, wallet.publicKey,1000000000*document.getElementById("sup").value, [], TOKEN_2022_PROGRAM_ID)
//         );

//         await wallet.sendTransaction(transaction3, connection);

//         console.log("Minted!")
//     }

//     return  <div className="h-screen w-full">
        
//         <div className="w-full absolute h-screen inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.25),transparent_70%)]"></div>
//         <div className="w-full absolute h-screen inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.25),transparent_70%)]"></div>

//         <div className="bg-white/10 backdrop-blur-xl border border-white/20 
//         rounded-2xl shadow-2xl p-8 max-w-md w-full">
//         <h1 className="text-2xl font-extrabold text-white mb-2 text-center">Solana Token Launchpad</h1><br/>
//         <input id="name" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
//                 border border-gray-600 focus:border-purple-500 
//                 focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Name'></input> <br />
//         <input id="smb" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
//                 border border-gray-600 focus:border-purple-500 
//                 focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Symbol'></input> <br />
        
//         <input id="sup" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
//                 border border-gray-600 focus:border-purple-500 
//                 focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Initial Supply'></input> <br />
//         <button className="mt-6 w-full py-3 rounded-xl font-bold text-white 
//             bg-gradient-to-r from-purple-600 to-blue-600 
//             hover:scale-[1.02] active:scale-[0.98] transition transform shadow-lg" onClick={createToken}>Create a token</button>
//     </div>
//     </div>
    
// }


import { useState } from "react";
import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  TOKEN_2022_PROGRAM_ID,
  createMintToInstruction,
  createAssociatedTokenAccountInstruction,
  getMintLen,
  createInitializeMetadataPointerInstruction,
  createInitializeMintInstruction,
  TYPE_SIZE,
  LENGTH_SIZE,
  ExtensionType,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import { createInitializeInstruction, pack } from "@solana/spl-token-metadata";
import { motion } from "framer-motion";

export function TokenLaunchpad() {
  const { connection } = useConnection();
  const wallet = useWallet();

  // ✅ State instead of document.getElementById
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [supply, setSupply] = useState("");
  const [loading, setLoading] = useState(false);

  async function createToken() {
    try {
      setLoading(true);

      const mintKeypair = Keypair.generate();

      const metadata = {
        mint: mintKeypair.publicKey,
        name: name,
        symbol: symbol,
        uri: "https://cdn.100xdevs.com/metadata.json",
        additionalMetadata: [],
      };

      const mintLen = getMintLen([ExtensionType.MetadataPointer]);
      const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;

      const lamports =
        await connection.getMinimumBalanceForRentExemption(
          mintLen + metadataLen
        );

      const transaction = new Transaction().add(
        SystemProgram.createAccount({
          fromPubkey: wallet.publicKey,
          newAccountPubkey: mintKeypair.publicKey,
          space: mintLen,
          lamports,
          programId: TOKEN_2022_PROGRAM_ID,
        }),
        createInitializeMetadataPointerInstruction(
          mintKeypair.publicKey,
          wallet.publicKey,
          mintKeypair.publicKey,
          TOKEN_2022_PROGRAM_ID
        ),
        createInitializeMintInstruction(
          mintKeypair.publicKey,
          9,
          wallet.publicKey,
          null,
          TOKEN_2022_PROGRAM_ID
        ),
        createInitializeInstruction({
          programId: TOKEN_2022_PROGRAM_ID,
          mint: mintKeypair.publicKey,
          metadata: mintKeypair.publicKey,
          name: metadata.name,
          symbol: metadata.symbol,
          uri: metadata.uri,
          mintAuthority: wallet.publicKey,
          updateAuthority: wallet.publicKey,
        })
      );

      transaction.feePayer = wallet.publicKey;
      transaction.recentBlockhash = (
        await connection.getLatestBlockhash()
      ).blockhash;

      transaction.partialSign(mintKeypair);

      await wallet.sendTransaction(transaction, connection);

      const associatedToken = getAssociatedTokenAddressSync(
        mintKeypair.publicKey,
        wallet.publicKey,
        false,
        TOKEN_2022_PROGRAM_ID
      );

      const transaction2 = new Transaction().add(
        createAssociatedTokenAccountInstruction(
          wallet.publicKey,
          associatedToken,
          wallet.publicKey,
          mintKeypair.publicKey,
          TOKEN_2022_PROGRAM_ID
        )
      );

      await wallet.sendTransaction(transaction2, connection);

      const transaction3 = new Transaction().add(
        createMintToInstruction(
          mintKeypair.publicKey,
          associatedToken,
          wallet.publicKey,
          1000000000 * Number(supply),
          [],
          TOKEN_2022_PROGRAM_ID
        )
      );

      await wallet.sendTransaction(transaction3, connection);

      console.log("✅ Token created!");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center bg-[#0b0b0f] text-white relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.25),transparent_40%)]"></div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.2),transparent_40%)]"></div>

      {/* Card */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/5 backdrop-blur-2xl border border-white/10 
        rounded-3xl shadow-[0_0_50px_rgba(139,92,246,0.15)] 
        p-8 max-w-md w-full space-y-5"
      >
        <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Launch Tokens on Devnet
        </h1>

        <p className="text-sm text-gray-400 text-center">
          Create your Solana token instantly
        </p>

        {/* Inputs */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Token Name"
          className="w-full px-4 py-3 rounded-xl bg-white/5 text-white border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        <input
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Symbol"
          className="w-full px-4 py-3 rounded-xl bg-white/5 text-white border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        <input
          value={supply}
          onChange={(e) => setSupply(e.target.value)}
          placeholder="Initial Supply"
          type="number"
          className="w-full px-4 py-3 rounded-xl bg-white/5 text-white border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={createToken}
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-lg shadow-purple-500/20 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Token"}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}