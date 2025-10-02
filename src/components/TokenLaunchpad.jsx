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

import { Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { MINT_SIZE, TOKEN_2022_PROGRAM_ID, createMintToInstruction, createAssociatedTokenAccountInstruction, getMintLen, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, TYPE_SIZE, LENGTH_SIZE, ExtensionType, mintTo, getOrCreateAssociatedTokenAccount, getAssociatedTokenAddressSync } from "@solana/spl-token"
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata';


export function TokenLaunchpad() {
    const { connection } = useConnection();
    const wallet = useWallet();

    async function createToken() {
        const mintKeypair = Keypair.generate();
        const metadata = {
            mint: mintKeypair.publicKey,
            name: document.getElementById("name").value,
            symbol: document.getElementById("smb").value,
            uri: 'https://cdn.100xdevs.com/metadata.json',
            additionalMetadata: [],
        };

        const mintLen = getMintLen([ExtensionType.MetadataPointer]);
        const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;

        const lamports = await connection.getMinimumBalanceForRentExemption(mintLen + metadataLen);

        const transaction = new Transaction().add(
            SystemProgram.createAccount({
                fromPubkey: wallet.publicKey,
                newAccountPubkey: mintKeypair.publicKey,
                space: mintLen,
                lamports,
                programId: TOKEN_2022_PROGRAM_ID,
            }),
            createInitializeMetadataPointerInstruction(mintKeypair.publicKey, wallet.publicKey, mintKeypair.publicKey, TOKEN_2022_PROGRAM_ID),
            createInitializeMintInstruction(mintKeypair.publicKey, 9, wallet.publicKey, null, TOKEN_2022_PROGRAM_ID),
            createInitializeInstruction({
                programId: TOKEN_2022_PROGRAM_ID,
                mint: mintKeypair.publicKey,
                metadata: mintKeypair.publicKey,
                name: metadata.name,
                symbol: metadata.symbol,
                uri: metadata.uri,
                mintAuthority: wallet.publicKey,
                updateAuthority: wallet.publicKey,
            }),
        );
            
        transaction.feePayer = wallet.publicKey;
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
        transaction.partialSign(mintKeypair);

        await wallet.sendTransaction(transaction, connection);

        console.log(`Token mint created at ${mintKeypair.publicKey.toBase58()}`);
        const associatedToken = getAssociatedTokenAddressSync(
            mintKeypair.publicKey,
            wallet.publicKey,
            false,
            TOKEN_2022_PROGRAM_ID,
        );

        console.log(associatedToken.toBase58());

        const transaction2 = new Transaction().add(
            createAssociatedTokenAccountInstruction(
                wallet.publicKey,
                associatedToken,
                wallet.publicKey,
                mintKeypair.publicKey,
                TOKEN_2022_PROGRAM_ID,
            ),
        );

        await wallet.sendTransaction(transaction2, connection);

        const transaction3 = new Transaction().add(
            createMintToInstruction(mintKeypair.publicKey, associatedToken, wallet.publicKey,1000000000*document.getElementById("sup").value, [], TOKEN_2022_PROGRAM_ID)
        );

        await wallet.sendTransaction(transaction3, connection);

        console.log("Minted!")
    }

    return  <div className="h-screen w-full">
        
        <div className="w-full h-screen absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.25),transparent_70%)]"></div>
        <div className="w-full h-screen absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.25),transparent_70%)]"></div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 
        rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-extrabold text-white mb-2 text-center">Solana Token Launchpad</h1><br/>
        <input id="name" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
                border border-gray-600 focus:border-purple-500 
                focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Name'></input> <br />
        <input id="smb" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
                border border-gray-600 focus:border-purple-500 
                focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Symbol'></input> <br />
        
        <input id="sup" className='inputText w-full px-4 py-3 rounded-xl bg-white/5 text-white 
                border border-gray-600 focus:border-purple-500 
                focus:ring-2 focus:ring-purple-500 outline-none transition' type='text' placeholder='Initial Supply'></input> <br />
        <button className="mt-6 w-full py-3 rounded-xl font-bold text-white 
            bg-gradient-to-r from-purple-600 to-blue-600 
            hover:scale-[1.02] active:scale-[0.98] transition transform shadow-lg" onClick={createToken}>Create a token</button>
    </div>
    </div>
    
}