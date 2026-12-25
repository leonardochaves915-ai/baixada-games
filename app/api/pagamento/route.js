import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { randomUUID } from "crypto";

export async function POST(request) {
  try {
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;

    if (!accessToken) {
      return NextResponse.json(
        { erro: "Credencial do Mercado Pago não configurada." },
        { status: 500 }
      );
    }

    const { jogoId, email } = await request.json();

    const jogos = {
      1: { nome: "Corrida Urbana", valor: 29.90 },
      2: { nome: "Aventura Selvagem", valor: 39.90 },
      3: { nome: "Batalha de Arena", valor: 19.90 },
      4: { nome: "Mistério da Cidade", valor: 24.90 }
    };

    const jogo = jogos[Number(jogoId)];

    if (!jogo) {
      return NextResponse.json(
        { erro: "Jogo inválido ou indisponível." },
        { status: 400 }
      );
    }

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { erro: "Informe um e-mail válido." },
        { status: 400 }
      );
    }

    const cliente = new MercadoPagoConfig({
      accessToken
    });

    const pagamento = new Payment(cliente);

    const resultado = await pagamento.create({
      body: {
        transaction_amount: jogo.valor,
        description: jogo.nome + " - BAIXADA GAMES",
        payment_method_id: "pix",
        payer: {
          email: email.trim()
        }
      },
      requestOptions: {
        idempotencyKey: randomUUID()
      }
    });

    return NextResponse.json({
      id: resultado.id,
      status: resultado.status,
      qrCode: resultado.point_of_interaction?.transaction_data?.qr_code,
      qrCodeBase64:
        resultado.point_of_interaction?.transaction_data?.qr_code_base64
    });

  } catch (error) {
    console.error("Erro no pagamento:", error);

    return NextResponse.json(
      { erro: "Não foi possível gerar o pagamento PIX." },
      { status: 500 }
    );
  }
}