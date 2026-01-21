import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "./ui/Buttons";
import { Input, Textarea } from "./ui/Inputs";
import { getSuperheroById, updateSuperhero } from "../api/superhero";
import { EditFormValues, Image } from "../types/superhero";
import { getFullImageUrl } from "../utils/url";

export const EditSuperheroForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [existingImages, setExistingImages] = useState<Image[]>([]);
  
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditFormValues>({
    defaultValues: {
      superpowers: [],
    },
  });
  const [removedImageIds, setRemovedImageIds] = useState<number[]>([]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "superpowers",
  });
  useEffect(() => {
    if (!id) return;

    const loadHero = async () => {
      const hero = await getSuperheroById(Number(id));
      setExistingImages(hero.images || []);
      reset({
        nickname: hero.nickname,
        realName: hero.realName,
        originDescription: hero.originDescription,
        catchPhrase: hero.catchPhrase,
        superpowers: hero.superpowers.map((p) => ({
          value: p.powerName,
        })),
        removeImages: [],
      });
    };

    loadHero();
  }, [id, reset]);

  const onSubmit = async (data: EditFormValues) => {
    if (!id) return;

    const formData = new FormData();

    formData.append("nickname", data.nickname);
    formData.append("realName", data.realName);
    formData.append("originDescription", data.originDescription);
    formData.append("catchPhrase", data.catchPhrase);

    data.superpowers.forEach((p) => formData.append("superpowers", p.value));

    console.log("Removed Image IDs:", removedImageIds);
    removedImageIds.forEach((id) =>
      formData.append("removeImages", String(id))
    );

    if (data.images?.length) {
      Array.from(data.images).forEach((file) =>
        formData.append("images", file)
      );
    }

    await updateSuperhero(Number(id), formData);
    navigate(`/superheroes/${id}`);
  };

  const handleRemoveExistingImage = (imageId: number) => {
    setExistingImages((prev) =>
      prev.filter((image) => image.id !== imageId)
    );
    setRemovedImageIds((prev) => [...prev, imageId]);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold text-center text-blue-600">
        ✏️ Edit Superhero
      </h2>

      <Input
        {...register("nickname", { required: "Nickname is required" })}
        label="Nickname"
        error={errors.nickname?.message}
      />

      <Input
        {...register("realName", { required: "Real name is required" })}
        label="Real Name"
        error={errors.realName?.message}
      />

      <Input {...register("catchPhrase")} label="Catch Phrase" />

      <Textarea
        {...register("originDescription", {
          required: "Origin description is required",
        })}
        label="Origin Description"
        rows={3}
        error={errors.originDescription?.message}
      />
      <div className="space-y-2">
        <label className="font-medium text-gray-700">Superpowers</label>

        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <Input
              {...register(`superpowers.${index}.value` as const, {
                required: "Required",
              })}
              placeholder="Superpower"
              error={errors.superpowers?.[index]?.value?.message}
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => remove(index)}
              className="text-red-500"
            >
              ✕
            </Button>
          </div>
        ))}

        <Button
          type="button"
          variant="ghost"
          onClick={() => append({ value: "" })}
          className="text-xs"
        >
          + Add superpower
        </Button>
      </div>
      <div className="space-y-2">
        <label className="font-medium text-gray-700">Existing Images</label>

        <div className="grid grid-cols-3 gap-4">
          {existingImages.map((img) => (
            <div key={img.id} className="relative group">
              <img
                src={getFullImageUrl(img.imageUrl)}
                alt="Superhero"
                className="w-full h-32 object-cover rounded-xl"
              />

              <Button
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full px-2 py-1 text-xs opacity-0 group-hover:opacity-100"
                onClick={() => handleRemoveExistingImage(img.id || 0)}
              >
                ✕
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="font-medium text-gray-700">Add Images</label>
        <Input type="file" multiple accept="image/*" {...register("images")} />
      </div>

      <Button
        type="submit"
        variant="success"
        disabled={isSubmitting}
        className="w-full py-3"
      >
        {isSubmitting ? "Updating..." : "Update Superhero"}
      </Button>
    </form>
  );
};
